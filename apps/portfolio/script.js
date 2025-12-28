// Cursor and Animation State
let mouseX = 0;
let mouseY = 0;
let blobX = 0;
let blobY = 0;
let lastMouseX = 0;
let lastMouseY = 0;
let mouseSpeed = 0;
let trailCounter = 0;

// Elements
const blob = document.querySelector('.blob-cursor');
const revealLayer = document.querySelector('.reveal-layer');
const trailContainer = document.querySelector('.blob-trail-container');
const invertibleElements = document.querySelectorAll('[data-invertible]');
const backgroundLayer = document.querySelector('.background-layer');
const nameContainer = document.querySelector('.name-container');
const navContainer = document.querySelector('.nav-container');
const socialContainer = document.querySelector('.social-container');
const waveLines = document.querySelectorAll('.wave-line');

// Configuration
const BLOB_SIZE = 300;
const BLOB_LAG = 0.15; // Smoothing factor for blob movement (lower = more lag)
const TRAIL_THRESHOLD = 2; // Minimum speed to create trails
const TRAIL_FREQUENCY = 3; // Create trail every N frames when moving fast
const PARALLAX_STRENGTH = 0.02; // Strength of parallax effect

// Initialize
document.body.classList.add('loading');
window.addEventListener('load', () => {
    document.body.classList.remove('loading');
    document.body.classList.add('loaded');
    initWaveLines();
});

// Mouse Movement Tracking
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Calculate mouse speed
    const deltaX = mouseX - lastMouseX;
    const deltaY = mouseY - lastMouseY;
    mouseSpeed = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    lastMouseX = mouseX;
    lastMouseY = mouseY;

    // Update wave lines based on mouse position
    updateWaveLines(mouseX, mouseY);
});

// Animation Loop
function animate() {
    // Smooth blob movement with lag
    blobX += (mouseX - blobX) * BLOB_LAG;
    blobY += (mouseY - blobY) * BLOB_LAG;

    // Update blob position
    blob.style.left = `${blobX}px`;
    blob.style.top = `${blobY}px`;

    // Morphing blob shape based on movement speed
    const morphSpeed = Math.min(mouseSpeed / 10, 1);
    const borderRadius = `${45 + morphSpeed * 10}% ${55 - morphSpeed * 10}% ${60 - morphSpeed * 5}% ${40 + morphSpeed * 5}% / ${50 + morphSpeed * 5}% ${45 + morphSpeed * 10}% ${55 - morphSpeed * 10}% ${50 - morphSpeed * 5}%`;
    blob.style.borderRadius = borderRadius;

    // Update reveal mask
    const radius = BLOB_SIZE / 2;
    revealLayer.style.clipPath = `circle(${radius}px at ${blobX}px ${blobY}px)`;

    // Create trails when moving fast
    if (mouseSpeed > TRAIL_THRESHOLD) {
        trailCounter++;
        if (trailCounter % TRAIL_FREQUENCY === 0) {
            createTrail(blobX, blobY, mouseSpeed);
        }
    } else {
        trailCounter = 0;
    }

    // Check for text inversion
    checkInversion();

    // Apply parallax effect
    applyParallax();

    requestAnimationFrame(animate);
}

// Create Blob Trail
function createTrail(x, y, speed) {
    const trail = document.createElement('div');
    trail.className = 'blob-trail';

    // Trail size based on speed
    const size = Math.min(30 + speed * 2, 80);
    trail.style.width = `${size}px`;
    trail.style.height = `${size}px`;
    trail.style.left = `${x}px`;
    trail.style.top = `${y}px`;
    trail.style.transform = 'translate(-50%, -50%)';

    trailContainer.appendChild(trail);

    // Remove trail after animation
    setTimeout(() => {
        trail.remove();
    }, 600);
}

// Check if blob is hovering over invertible elements
function checkInversion() {
    const blobRect = {
        left: blobX - BLOB_SIZE / 2,
        right: blobX + BLOB_SIZE / 2,
        top: blobY - BLOB_SIZE / 2,
        bottom: blobY + BLOB_SIZE / 2
    };

    invertibleElements.forEach(element => {
        const rect = element.getBoundingClientRect();

        // Check if blob overlaps with element
        const isOverlapping = !(
            blobRect.right < rect.left ||
            blobRect.left > rect.right ||
            blobRect.bottom < rect.top ||
            blobRect.top > rect.bottom
        );

        if (isOverlapping) {
            element.classList.add('inverted');
        } else {
            element.classList.remove('inverted');
        }
    });
}

// Apply Parallax Effect
function applyParallax() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Calculate offset from center
    const offsetX = (mouseX - centerX) * PARALLAX_STRENGTH;
    const offsetY = (mouseY - centerY) * PARALLAX_STRENGTH;

    // Apply parallax to background layers (opposite direction)
    backgroundLayer.style.transform = `translate(${-offsetX}px, ${-offsetY}px) scale(1.05)`;
    revealLayer.style.transform = `translate(${-offsetX}px, ${-offsetY}px) scale(1.05)`;

    // Apply subtle parallax to text elements (same direction, less movement)
    const textOffsetX = offsetX * 0.5;
    const textOffsetY = offsetY * 0.5;

    nameContainer.style.transform = `translate(${textOffsetX}px, ${textOffsetY}px)`;
    navContainer.style.transform = `translate(${textOffsetX}px, ${textOffsetY}px)`;
    socialContainer.style.transform = `translate(${textOffsetX}px, ${textOffsetY}px)`;
}

// Initialize Wave Lines
function initWaveLines() {
    const svgWidth = window.innerWidth;
    const svgHeight = window.innerHeight;

    waveLines.forEach((wave, index) => {
        const amplitude = 30 + index * 10;
        const frequency = 0.003 - index * 0.0005;
        const offset = index * (svgHeight / 4);

        updateWavePath(wave, svgWidth, svgHeight, amplitude, frequency, offset, 0, 0);
    });
}

// Update Wave Lines based on mouse position
function updateWaveLines(mouseX, mouseY) {
    const svgWidth = window.innerWidth;
    const svgHeight = window.innerHeight;

    waveLines.forEach((wave, index) => {
        const amplitude = 30 + index * 10;
        const frequency = 0.003 - index * 0.0005;
        const offset = index * (svgHeight / 4);

        // Mouse influence on waves
        const mouseInfluenceX = (mouseX / svgWidth - 0.5) * 20;
        const mouseInfluenceY = (mouseY / svgHeight - 0.5) * 10;

        updateWavePath(wave, svgWidth, svgHeight, amplitude, frequency, offset, mouseInfluenceX, mouseInfluenceY);
    });
}

// Create Wave Path
function updateWavePath(wave, width, height, amplitude, frequency, offset, mouseX, mouseY) {
    let pathData = `M 0,${offset + height / 3}`;

    for (let x = 0; x <= width; x += 10) {
        const y = offset + height / 3 +
                  Math.sin(x * frequency) * amplitude +
                  Math.sin(x * frequency * 2) * (amplitude / 2) +
                  mouseY;
        pathData += ` L ${x + mouseX},${y}`;
    }

    wave.setAttribute('d', pathData);
}

// Handle window resize
window.addEventListener('resize', () => {
    initWaveLines();
});

// Hide cursor when mouse leaves window
document.addEventListener('mouseleave', () => {
    blob.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
    blob.style.opacity = '1';
});

// Start animation loop
animate();

// Smooth scroll for portfolio link (if you add sections later)
document.querySelector('.portfolio-link').addEventListener('click', (e) => {
    const href = e.target.getAttribute('href');
    if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});
