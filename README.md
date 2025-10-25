# Nethsara Dissanayaka - Portfolio Website

A modern, animated portfolio website showcasing AI Engineering expertise, built with Next.js, React Three Fiber, and Framer Motion.

## Features

- 🎨 Modern and responsive design
- 🎭 Smooth animations with Framer Motion
- 🌐 3D graphics with React Three Fiber
- ⚡ Built with Next.js 14 and TypeScript
- 🎯 Interactive particle background
- 📱 Mobile-friendly navigation
- 🎨 Beautiful gradient effects
- 💼 Project showcase section
- 📧 Contact form

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** TailwindCSS
- **3D Graphics:** React Three Fiber, Three.js
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Customization

### Personal Information

Update the following files with your information:

- `components/Hero.tsx` - Name, title, and social links
- `components/About.tsx` - About section content
- `components/Skills.tsx` - Your skills and proficiency levels
- `components/Projects.tsx` - Your projects with descriptions
- `components/Contact.tsx` - Contact information

### Colors

Modify the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  accent: '#ec4899',
}
```

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Scene3D.tsx
│   └── ParticlesBackground.tsx
├── public/
├── package.json
└── README.md
```

## License

© 2024 Nethsara Dissanayaka. All rights reserved.

## Contact

- Email: nethsara@example.com
- GitHub: [Your GitHub]
- LinkedIn: [Your LinkedIn]
