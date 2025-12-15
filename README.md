# X10 / Extends Interactive - Corporate Website

A modern, professional B2B website showcasing X10/Extends Interactive' 15 years of game development excellence and 7 years of blockchain innovation.

## 🎯 Overview

This static website serves as a comprehensive B2B portal highlighting:

- Game development services (Unity, mobile, console, PC, Web)
- Web3 & Blockchain expertise (7 years of proven experience)
- Award-winning portfolio (So Many Me, A.R.E.S., Morning Moon Village)
- Professional outsourcing services for game studios and publishers

## 🏗️ Built With

- **React 19** - UI framework
- **Vite 7** - Build tool and dev server
- **React Router 7** - Client-side routing
- **CSS3** - Custom styling (no framework dependencies)

## 📁 Project Structure

```
x10-tech-website/
├── docs/              # Source documentation
│   ├── spec.md       # Website specification
│   └── questions.md  # Q&A for content
├── dist/             # Production build (generated)
├── src/
│   ├── components/   # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   ├── pages/        # Page components
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── Portfolio.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── App.jsx       # Main app component
│   ├── main.jsx      # Entry point
│   └── index.css     # Global styles
├── index.html        # HTML template
└── vite.config.js    # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
# Build static files
npm run build
```

Static files will be generated in the `dist/` directory.

### Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

## 📄 Pages

1. **Home** (`/`) - Hero section, key stats, service preview, featured projects
2. **Services** (`/services`) - Detailed service offerings with anchor links
3. **Portfolio** (`/portfolio`) - Case studies showcasing expertise
4. **About Us** (`/about`) - Company history, values, team, timeline
5. **Contact** (`/contact`) - Contact form, info, and FAQs

## 🎨 Features

- ✅ Fully responsive design (mobile-first)
- ✅ SEO optimized (meta tags, semantic HTML)
- ✅ Fast loading performance
- ✅ Clean, professional design
- ✅ Easy navigation with sticky header
- ✅ Client-side routing (no page reloads)
- ✅ Contact form with validation
- ✅ Service-specific anchor links

## 📊 Key Highlights

The website emphasizes:

- **15 years** of game development experience
- **7 years** of Web3/blockchain expertise
- **5 years** of proven live service experience
- Multiple platform expertise (PC, Console, Mobile, Web)
- Award-winning portfolio (Unity Showcase, 90%+ Steam ratings)
- Bangkok-based team with global time zone flexibility

## 🎯 Target Audience

- Game publishers
- Web3 startups
- Game studios needing co-development
- Brands looking for gamification
- Investors

## 📝 Content Sources

All content is based on:

- `docs/spec.md` - Comprehensive website specification
- `docs/questions.md` - Q&A providing detailed company information

## 🚢 Deployment

The `dist/` folder contains production-ready static files that can be deployed to:

- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

### Deploy to Netlify (Quick)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## 📧 Contact

For inquiries about this website or X10's services:

- **Email:** contact@x10games.com
- **Location:** Bangkok, Thailand

## 📄 License

Copyright © 2025 Extends Interactive Co., Ltd. All rights reserved.
