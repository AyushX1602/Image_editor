# 🎨 Image Editor

A modern, feature-rich web-based image editor built with vanilla JavaScript, HTML, and CSS. Apply real-time filters, use preset effects, and download your edited images instantly.

## ✨ Features

- **Real-time Image Filtering** - Apply filters instantly with smooth performance
- **10+ Filter Options**:
  - Brightness
  - Contrast
  - Saturation
  - Hue Rotation
  - Blur
  - Grayscale
  - Sepia
  - Opacity
  - Invert
- **10 Preset Effects**:
  - Normal
  - Vintage
  - Cold
  - Warm
  - Black & White
  - Dramatic
  - Dreamy
  - Cinematic
  - Faded
  - Vibrant
- **Interactive UI** - Smooth sliders with visual feedback
- **Download Edited Images** - Save your work as PNG
- **Reset Filters** - Quickly revert to original
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark Theme** - Easy on the eyes with modern aesthetics

## 🚀 Demo

![Image Editor Preview](screenshot.png)

## 💻 Technologies Used

- HTML5 Canvas API
- CSS3 (Custom Properties, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- RemixIcon for icons

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/AyushX1602/Image_editor.git
```

2. Navigate to the project directory:
```bash
cd Image_editor
```

3. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
```

4. Visit `http://localhost:8000` in your browser

## 🎯 Usage

1. **Upload Image**: Click "Choose Image" button to select an image from your device
2. **Apply Filters**: Use the sliders in the right panel to adjust individual filters
3. **Try Presets**: Click on any preset button for instant effects
4. **Reset**: Click "Reset" button to remove all filters
5. **Download**: Click "Download" button to save your edited image

## 📁 Project Structure

```
Image-editor/
│
├── index.html          # Main HTML file
├── style.css           # Styling and layout
├── theme.css           # CSS variables and theming
├── script.js           # Core JavaScript logic
└── README.md           # Project documentation
```

## 🎨 Filter Details

| Filter | Range | Default | Effect |
|--------|-------|---------|--------|
| Brightness | 0-200% | 100% | Adjusts image brightness |
| Contrast | 0-200% | 100% | Controls contrast levels |
| Saturation | 0-200% | 100% | Adjusts color intensity |
| Hue Rotation | 0-360° | 0° | Shifts color spectrum |
| Blur | 0-10px | 0px | Applies gaussian blur |
| Grayscale | 0-100% | 0% | Converts to grayscale |
| Sepia | 0-100% | 0% | Applies sepia tone |
| Opacity | 0-100% | 100% | Controls transparency |
| Invert | 0-100% | 0% | Inverts colors |

## 🎭 Preset Effects

- **Vintage**: Warm tones with sepia for old photo effect
- **Cold**: Cool blue tones with high saturation
- **Warm**: Orange/yellow tones for cozy feel
- **Black & White**: High contrast monochrome
- **Dramatic**: Maximum contrast and saturation
- **Dreamy**: Soft ethereal look with slight blur
- **Cinematic**: Movie-like color grading
- **Faded**: Washed out retro aesthetic
- **Vibrant**: Bright and colorful enhancement

## 🔧 Customization

### Adding New Filters

Edit `script.js` and add to the `filters` object:

```javascript
const filters = {
    // ...existing filters
    newFilter: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%',
    }
};
```

### Creating Custom Presets

Add to the `presets` object in `script.js`:

```javascript
const presets = {
    // ...existing presets
    myPreset: {
        brightness: 120,
        contrast: 110,
        // ...other filter values
    }
};
```

### Theming

Modify CSS variables in `theme.css`:

```css
:root {
    --bg-primary-color: rgb(16, 16, 16);
    --bg-secondary-color: rgb(32, 32, 32);
    /* ...customize colors */
}
```

## 🌟 Features Coming Soon

- [ ] Multiple image support
- [ ] Undo/Redo functionality
- [ ] Image cropping and resizing
- [ ] Text overlay
- [ ] More filter presets
- [ ] Save/Load filter configurations
- [ ] Comparison view (before/after)
- [ ] Batch processing

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Ayush**
- GitHub: [@AyushX1602](https://github.com/AyushX1602)

## 🙏 Acknowledgments

- [RemixIcon](https://remixicon.com/) for beautiful icons
- Canvas API documentation from MDN
- Inspiration from modern photo editing applications

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Made with ❤️ by Ayush
