# Abdullah's Portfolio Website

## Overview
A personal portfolio website for Abdullah, a Full Stack Developer. Built with React + Vite, with light and dark themes, Lenis smooth scrolling and Framer Motion reveals.

## Tech Stack
- **Framework**: React 18
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS with CSS variable design tokens
- **State Management**: Redux Toolkit (mobile menu)
- **Animations**: Framer Motion + Lenis + Canvas 2D particle background
- **Contact Form**: FormSubmit
- **Icons**: React Icons

## Project Structure
```
src/
├── components/
│   ├── aboutMeSection/
│   ├── contactMeSection/
│   ├── footer/
│   ├── heroSection/
│   ├── journeySection/     # Education, award and certifications
│   ├── navbar/
│   ├── projectsSection/    # FeaturedProject (Pulse) and project cards
│   ├── skillsSection/
│   ├── subHeroSection/     # Tech marquee
│   ├── three/              # Canvas 2D particle background
│   └── ui/                 # Reveal, Lightbox, SmoothLink, ThemeToggle, ScrollProgress
├── data/projects.js        # All project content: edit this to add or change projects
├── framerMotion/           # Animation variants
├── hooks/                  # useActiveSection
├── lib/smoothScroll.js     # Lenis setup and scroll helpers
├── state/                  # Redux store and slices
├── App.jsx
└── main.jsx
public/
├── images/                 # WebP images, including pulse/ and projects/
├── cv.pdf
└── og-image.jpg            # Social share preview
```

## Development
- **Run Development Server**: `npm run dev`
- **Build for Production**: `npm run build`
- **Preview Production Build**: `npm run preview`

## Configuration
- Development server runs on port 5000
- Vite configured to allow all hosts for Replit proxy compatibility
- Colours are CSS variables in src/index.css, switched by the data-theme attribute on the html element

