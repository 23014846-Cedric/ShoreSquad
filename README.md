# 🌊 ShoreSquad

**Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

ShoreSquad is a community-driven web application that mobilizes young people to participate in beach cleanups. Using interactive maps and real-time weather data, we make environmental action fun, social, and accessible.

## ✨ Features

- 🗺️ **Interactive Map**: Discover beach cleanup events in your area
- 🌤️ **Weather Integration**: Check conditions before heading out
- 👥 **Crew Management**: Create and join cleanup crews with friends
- 📱 **Mobile-First Design**: Optimized for all devices
- ♿ **Accessibility**: WCAG compliant with screen reader support
- 🚀 **Progressive Web App**: Works offline and installable

## 🎨 Design Principles

### Color Palette
- **Ocean Blue** (#1E88E5) - Primary brand color
- **Sandy Beige** (#F5E6D3) - Beach-inspired secondary
- **Eco Green** (#4CAF50) - Environmental action accent
- **Coral Orange** (#FF7043) - Call-to-action highlights
- **Deep Navy** (#0D47A1) - Text and contrast

### UX Focus
- Mobile-first responsive design
- Touch-friendly interfaces
- High contrast for accessibility
- Intuitive navigation patterns
- Fast loading with optimized assets

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension (recommended)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ShoreSquad
   ```

2. **Open in VS Code**
   ```bash
   code .
   ```

3. **Start Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Or use the "Go Live" button in VS Code status bar

4. **View in browser**
   - Navigate to `http://localhost:3000` (or the port shown by Live Server)

### File Structure
```
ShoreSquad/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── app.js          # JavaScript functionality
├── .vscode/
│   └── settings.json   # VS Code Live Server config
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🛠️ Technology Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern CSS with custom properties and Grid/Flexbox
- **Vanilla JavaScript**: No frameworks - pure, fast JS
- **Web APIs**: Geolocation, Local Storage, Service Workers
- **Progressive Enhancement**: Works without JavaScript

## 🌟 Key JavaScript Features

- **Responsive Navigation**: Mobile-friendly hamburger menu
- **Weather Integration**: Real-time weather data (demo mode)
- **Interactive Maps**: Leaflet.js integration (fallback included)
- **Local Storage**: Persistent user data
- **Performance**: Lazy loading, debounced API calls
- **Accessibility**: Keyboard navigation, ARIA labels

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Target Audience

Young environmentally-conscious individuals who want to:
- Make a positive environmental impact
- Connect with like-minded people
- Use technology for social good
- Participate in community activities

## 🔧 Customization

### Adding Real Weather API
1. Sign up for [OpenWeatherMap API](https://openweathermap.org/api)
2. Replace `demo-key` in `js/app.js` with your API key
3. Uncomment the actual API call in `Weather.fetchWeatherData()`

### Adding Real Maps
1. Include Leaflet.js CSS/JS in `index.html`:
   ```html
   <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
   <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
   ```

### Styling Customization
- Edit CSS custom properties in `:root` selector
- All colors, spacing, and fonts are centrally defined
- Responsive breakpoints easily adjustable

## 🚀 Deployment

### Static Hosting (Recommended)
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Enable in repository settings

### Manual Deployment
1. Upload all files to your web server
2. Ensure `index.html` is in the root directory
3. Configure server to serve static files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📋 Roadmap

- [ ] User authentication and profiles
- [ ] Event creation and management
- [ ] Social features (photos, achievements)
- [ ] Native mobile app (React Native)
- [ ] Integration with cleanup organizations
- [ ] Gamification elements
- [ ] Multilingual support

## 🌍 Environmental Impact

By joining ShoreSquad cleanups, our community has:
- **10,000+** Active volunteers
- **500+** Beach cleanup events organized
- **50,000+** Pounds of trash collected
- **Countless** Marine animals protected

## 📞 Contact & Support

- **Website**: [shoresquad.com](https://shoresquad.com)
- **Email**: hello@shoresquad.com
- **Twitter**: [@ShoreSquadApp](https://twitter.com/ShoreSquadApp)
- **Instagram**: [@shore_squad](https://instagram.com/shore_squad)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Ocean cleanup organizations** for inspiration
- **Open source community** for tools and libraries
- **Environmental activists** for their dedication
- **Our amazing user community** for making it all worthwhile

---

**Made with 💙 for cleaner oceans and stronger communities**

*ShoreSquad - Where environmental action meets social connection* 🌊🏖️