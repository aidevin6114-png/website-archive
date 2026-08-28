# Cosmic Archive - Galactic Exploration Website

A sci-fi themed website featuring real NASA galaxy images and inspirational quotes from famous scientists and thinkers.

## Features

- **Real NASA Images**: All galaxy images are real photographs from NASA's Hubble and James Webb Space Telescopes
- **Interactive Gallery**: Browse through stunning galaxy images with smooth transitions and keyboard/touch navigation
- **Quote of the Day**: Daily inspirational quotes from famous scientists like Albert Einstein, Carl Sagan, Neil deGrasse Tyson, and more
- **Sci-Fi Theme**: Immersive space-themed design with animated starfield background and glowing effects
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Easy to Use**: Simple navigation and intuitive interface

## Galaxies Featured

1. **Whirlpool Galaxy (M51)** - A classic spiral galaxy 31 million light-years away interacting with a companion galaxy
2. **Andromeda Galaxy (M31)** - Our nearest major galactic neighbor at 2.5 million light-years
3. **Pinwheel Galaxy (M101)** - A stunning face-on spiral galaxy 22 million light-years away
4. **Black Eye Galaxy (M64)** - A spiral galaxy 17 million light-years away known for its dark dust band

## Technology

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with animations, gradients, and responsive design
- **JavaScript** - Interactive features and dynamic content
- **No frameworks** - Pure vanilla JavaScript for maximum performance and simplicity

## How to Use

1. **Navigate** using the top menu (Home, Galaxy Gallery, Cosmic Quotes, About)
2. **Browse galaxies** using the Previous/Next buttons or click on thumbnails
3. **Use keyboard** (Arrow Left/Right) to navigate the gallery
4. **Swipe on mobile** to move between galaxy images
5. **Get new quotes** by clicking the "New Quote" button
6. **Share quotes** using the "Share Quote" button

## File Structure

```
website-archive/
├── index.html      # Main HTML structure
├── styles.css      # Sci-fi themed styling and animations
├── script.js       # Interactive functionality and quote database
├── images/         # Directory for local images (if needed)
└── README.md       # This file
```

## Image Credits

All galaxy images are courtesy of:
- NASA (National Aeronautics and Space Administration)
- ESA (European Space Agency)
- Hubble Heritage Team (AURA/STScI)

Images are in the public domain and can be freely used.

## Customization

### Adding More Quotes
Edit the `quotes` array in `script.js` to add more inspirational quotes:

```javascript
const quotes = [
    { text: "Your quote here", author: "Author Name" },
    // Add more quotes...
];
```

### Adding More Galaxies
1. Add a new gallery item in `index.html`
2. Add corresponding thumbnail
3. Update the gallery navigation logic in `script.js` if needed

### Changing Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00d4ff;
    --secondary-color: #9b59b6;
    --accent-color: #f39c12;
    /* ... more variables */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images from NASA servers
- Minimal JavaScript for fast loading
- CSS animations for smooth performance
- No external dependencies

## License

This project is open source and available for educational purposes. Galaxy images are in the public domain courtesy of NASA/ESA.

## Credits

- **NASA** for the stunning galaxy images
- **Famous scientists and thinkers** for their inspirational quotes
- **Built with passion** for space exploration and cosmic wonder

---

*Explore the cosmos, get inspired, and reach for the stars!* 🚀