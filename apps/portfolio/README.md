# Jose Ballestas - Portfolio Landing Page

A sophisticated, interactive portfolio landing page featuring a blob cursor reveal effect, parallax animations, and dynamic wave lines.

## Features

- **Blob Cursor Effect**: Organic, morphing blob that follows your mouse with smooth lag
- **Image Reveal**: The blob acts as a mask to reveal an alternate image (helmet photo) as you move your cursor
- **Trailing Effect**: Speed-based blob trails that follow cursor movement
- **Text Inversion**: All text elements (name, links, icons) dynamically invert to white when the blob hovers over them
- **Parallax Effects**: Subtle depth created by elements moving in response to cursor position
- **Animated Wave Lines**: Background wave lines that respond to mouse movement
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Setup Instructions

### 1. Add Your Images

You need to add two images to the `images/` directory:

1. **Background Image** (`headshot.jpg`): Your primary headshot photo
   - This is the default image visible across the entire viewport
   - Recommended: Professional headshot with good lighting

2. **Reveal Image** (`helmet.jpg`): Your alternate photo (racing helmet)
   - This image is revealed when the blob cursor moves over it
   - Recommended: Same dimensions as background image for seamless transition

**To add images:**
```bash
# From the apps/portfolio directory
cp /path/to/your/headshot.jpg images/headshot.jpg
cp /path/to/your/helmet-photo.jpg images/helmet.jpg
```

### 2. Update Social Media Links

Edit the `index.html` file and update the social media links with your actual profiles:

```html
<!-- Current placeholders -->
<a href="https://instagram.com/joseballestas" ...>
<a href="https://twitter.com/joseballestas" ...>
<a href="https://youtube.com/@joseballestas" ...>
<a href="https://linkedin.com/in/joseballestas" ...>
```

### 3. Open in Browser

Simply open `index.html` in a modern web browser:

```bash
# Option 1: Direct file
open index.html

# Option 2: Local server (recommended)
python -m http.server 8000
# Then visit http://localhost:8000 in your browser
```

## Customization

### Adjusting Blob Size

In `script.js`, modify the `BLOB_SIZE` constant:
```javascript
const BLOB_SIZE = 300; // Change this value (pixels)
```

Also update the corresponding CSS:
```css
.blob-cursor {
    width: 300px;  /* Match BLOB_SIZE */
    height: 300px; /* Match BLOB_SIZE */
}
```

### Changing Colors

In `style.css`, update the color values:
```css
/* Text color (default) */
.name, .portfolio-link, .social-link {
    color: #000000; /* Change to your preferred color */
}

/* Text color (when inverted by blob) */
[data-invertible].inverted,
[data-invertible].inverted .name,
[data-invertible].inverted .portfolio-link,
[data-invertible].inverted .social-link {
    color: #ffffff; /* Change to your preferred inverted color */
}
```

### Modifying Cursor Lag

In `script.js`, adjust the `BLOB_LAG` constant:
```javascript
const BLOB_LAG = 0.15; // Lower = more lag (0.05-0.3 recommended)
```

### Changing Typography

The page uses Google Fonts:
- **Name**: Playfair Display (serif)
- **Other text**: Inter (sans-serif)

To change fonts, update the Google Fonts import in `index.html` and the CSS font-family declarations.

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Touch interactions supported (blob follows touch position)

## Technical Details

### Performance Optimizations

- `will-change` CSS properties for smooth animations
- `requestAnimationFrame` for efficient animation loops
- Debounced trail creation to prevent excessive DOM manipulation
- Hardware-accelerated transforms for parallax effects

### Interactive Elements

1. **Blob Cursor**: Uses `clip-path` for circular reveal mask
2. **Trails**: Dynamically created/removed DOM elements with CSS animations
3. **Inversion Detection**: Bounding box collision detection
4. **Parallax**: Transform-based positioning relative to viewport center
5. **Waves**: SVG path manipulation based on sine functions

## License

Personal portfolio project for Jose Ballestas.

## Credits

Designed and developed for Jose Ballestas
Built with vanilla HTML, CSS, and JavaScript
