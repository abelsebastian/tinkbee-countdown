# Tinkbee Landing Page

A modern, dark-themed landing page built with React, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Verify setup (optional)
node check-setup.js

# Start development server
npm run dev

# Build for production
npm run build
```

## ✨ Features

- Countdown timer to launch date (March 7, 2026)
- Multiple animated sections
- Email signup modal
- Fully responsive design
- Brand colors: Yellow (#FACC15) and Blue (#1E90FF)

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component utilities

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── Hero.tsx                    # Hero section with countdown
│   │   ├── Tension.tsx                 # Tension section
│   │   ├── Identity.tsx                # Identity section
│   │   ├── Mystery.tsx                 # Mystery section
│   │   ├── Final.tsx                   # Final CTA section
│   │   └── SignupModal.tsx             # Email signup modal
│   ├── lib/
│   │   └── utils.ts                    # Utility functions
│   ├── App.tsx                         # Main app component
│   ├── main.tsx                        # Entry point
│   └── index.css                       # Global styles
├── components.json                     # shadcn/ui config
├── tailwind.config.js                  # Tailwind config
├── tsconfig.json                       # TypeScript config
└── vite.config.ts                      # Vite config
```

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get started in 3 steps
- **[SETUP.md](SETUP.md)** - Detailed setup guide
- **[TYPESCRIPT_FIX.md](TYPESCRIPT_FIX.md)** - Fix TypeScript cache errors

## 🎨 Customization

### Update Brand Colors

Edit `src/index.css` to change Tailwind CSS variables:

```css
:root {
  --primary: /* your color */;
  --accent: /* your color */;
}
```

### Customize Components

Edit components in `src/components/`:
- `Hero.tsx` - Main hero section with countdown
- `Tension.tsx` - Statement animations
- `Identity.tsx` - Card grid
- `Mystery.tsx` - Numbered reveals
- `Final.tsx` - Final CTA
- `SignupModal.tsx` - Email form

## 🔧 Development

### Install Dependencies
```bash
npm install
```

### Start Dev Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🌐 Deployment

### Netlify

1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel

1. Import your repository
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### Other Static Hosts

Build the project and upload the `dist` folder.

## 🐛 Troubleshooting

### Module not found errors
```bash
npm install
```

### TypeScript errors
Ensure all dependencies are installed:
```bash
npm install
```

### Tailwind not working
Verify `tailwind.config.js` includes your source files:
```js
content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"]
```

## 📝 License

Private project for Tinkbee.

---

**Built with ❤️ for Tinkbee - Where builders are made**
