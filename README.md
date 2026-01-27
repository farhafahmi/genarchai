# GenArchAI - Design Generation Module

A professional React web application that transforms 2D floor plan images into realistic 3D exterior architectural visualizations using Google AI Studio's Imagen API.

![GenArchAI Banner](https://img.shields.io/badge/GenArchAI-Design%20Module-1e3a8a?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38b2ac?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🎨 **Modern UI/UX**: Professional architectural design aesthetic with glassmorphism effects
- 📤 **Drag & Drop Upload**: Intuitive file upload with drag-and-drop support
- 🤖 **AI-Powered Generation**: Leverages Google AI Studio's Imagen API for realistic 3D exterior visualization
- 🎭 **Style Customization**: 6 pre-built architectural style suggestions plus custom prompt input
- 📊 **Real-time Progress**: Multi-stage loading indicators with progress messages
- 🔄 **Generation History**: Track all your generated designs (stored in component state)
- 💾 **Easy Download**: Download generated images with timestamp-based filenames
- 📱 **Responsive Design**: Fully responsive layout for desktop, tablet, and mobile
- ⚡ **Fast & Efficient**: Optimized with Vite for lightning-fast development and builds
- 🔒 **Secure**: API keys stored in environment variables, never exposed to client

## 🎯 Architectural Styles

Choose from professionally crafted architectural style prompts:

1. **Modern Minimalist** - Clean lines, glass facades, contemporary design
2. **Traditional Residential** - Brick facade, pitched roof, timeless style
3. **Contemporary Commercial** - Sleek design, professional appearance
4. **Sustainable Eco-Friendly** - Green roof, solar panels, natural materials
5. **Luxury Villa** - Elegant design, high-end materials, sophisticated architecture
6. **Industrial Modern** - Exposed materials, metal accents, urban style

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Google AI Studio API Key** ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Google AI Studio API key:
   ```env
   VITE_GOOGLE_AI_API_KEY=your_actual_api_key_here
   ```

   > ⚠️ **IMPORTANT**: Never commit your `.env` file to version control!

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

## 📖 Usage Guide

### Step 1: Upload Your Floor Plan
- Click the upload area or drag and drop your 2D floor plan image
- Supported formats: PNG, JPG, JPEG
- Maximum file size: 10MB

### Step 2: Customize Style (Optional)
- Select a pre-built architectural style from the 6 suggestions, or
- Enter your own custom prompt in the text area
- Leave blank to use the default architectural visualization prompt

### Step 3: Generate
- Click the "Generate 3D Exterior" button
- Wait for the AI to analyze and generate (typically 10-30 seconds)
- View progress messages as the generation proceeds

### Step 4: View & Download
- Compare input floor plan with generated 3D exterior side-by-side
- Download the generated image with one click
- Generate new variations with different prompts
- Start over with a new floor plan

## 🏗️ Project Structure

```
genarchdesign/
├── public/               # Static assets
├── src/
│   ├── components/       # React components
│   │   ├── FileUpload.jsx
│   │   ├── LoadingState.jsx
│   │   ├── ResultDisplay.jsx
│   │   ├── PromptSuggestions.jsx
│   │   └── ErrorMessage.jsx
│   ├── services/         # API services
│   │   └── imagenService.js
│   ├── App.jsx           # Main application component
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles + Tailwind
├── .env.example          # Environment variable template
├── .gitignore            # Git ignore rules
├── index.html            # HTML entry point
├── package.json          # Dependencies and scripts
├── postcss.config.js     # PostCSS configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── vite.config.js        # Vite configuration
└── README.md             # This file
```

## 🔧 Configuration

### API Configuration

The application uses Google AI Studio's Imagen API. To configure:

1. Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Add it to your `.env` file as `VITE_GOOGLE_AI_API_KEY`
3. The API endpoint is configured in `src/services/imagenService.js`

### Customizing Styles

Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  primary: {
    600: '#1e3a8a',  // Deep blue
    // ... other shades
  },
  accent: {
    600: '#14b8a6',  // Teal
    // ... other shades
  },
}
```

## 🎨 Design Features

### Glassmorphism
Beautiful glass-like effects with backdrop blur for a modern, premium feel.

### Smooth Animations
- Fade-in animations for content
- Hover effects on interactive elements
- Loading spinners with pulsing glow
- Progress bars with smooth transitions

### Responsive Grid
- Single column on mobile
- Two-column side-by-side comparison on desktop
- Adaptive spacing and sizing

## 🐛 Troubleshooting

### "API key not found" error
- Make sure you created a `.env` file in the root directory
- Verify the variable name is exactly `VITE_GOOGLE_AI_API_KEY`
- Restart the dev server after adding the API key

### "Invalid API key" error
- Check that your API key is correct
- Ensure your API key has the necessary permissions
- Verify your Google AI Studio account is active

### File upload not working
- Check that the file is in PNG, JPG, or JPEG format
- Ensure the file size is under 10MB
- Try a different browser if the issue persists

### Generation takes too long
- The Imagen API typically takes 10-30 seconds
- Check your internet connection
- Verify the image size isn't too large

## 📦 Building for Production

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

The build output will be in the `dist/` directory, ready for deployment.

## 🚀 Deployment

You can deploy this application to any static hosting service:

- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Use GitHub Actions or manual deployment
- **Firebase Hosting**: `firebase deploy`

> ⚠️ Remember to set your environment variables in your hosting platform's settings!

## 🔐 Security Notes

- ✅ API keys are stored in environment variables
- ✅ `.env` file is excluded from version control via `.gitignore`
- ✅ No sensitive data stored in localStorage or sessionStorage
- ✅ All API calls include proper error handling
- ⚠️ For production, consider using a backend proxy to hide your API key

## 🤝 Contributing

This is a final year project module. If you'd like to extend or improve it:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for educational purposes as part of a final year architecture project.

## 🙏 Acknowledgments

- **Google AI Studio** for providing the Imagen API
- **React** for the powerful UI framework
- **Tailwind CSS** for the utility-first styling
- **Vite** for the blazing-fast build tool

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the [Google AI Studio documentation](https://ai.google.dev/docs)
3. Check console logs for detailed error messages

---

**Built with ❤️ for GenArchAI - Transforming architectural visions into reality**
