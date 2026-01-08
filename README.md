# iOS Developer Portfolio

A modern, unique portfolio website for an iOS Developer built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Deployed on Vercel.

## Features

- 🎨 **Modern Design**: Beautiful gradient backgrounds, glass morphism effects, and smooth animations
- 📱 **Fully Responsive**: Optimized for all device sizes
- ⚡ **Performance**: Built with Next.js 14 for optimal performance
- 🎭 **Animations**: Smooth scroll animations using Framer Motion
- 🌈 **Unique UI**: Custom gradient effects and glass morphism design
- 📧 **Contact Form**: Interactive contact form for inquiries

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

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

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Deployment on Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Customization

- Update personal information in the component files
- Modify colors in `tailwind.config.ts`
- Add your projects in `components/Projects.tsx`
- Update social links in `components/Contact.tsx`
- Customize animations in component files

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Skills.tsx       # Skills section
│   ├── Projects.tsx     # Projects section
│   ├── Contact.tsx      # Contact section
│   └── Footer.tsx       # Footer
└── public/              # Static assets
```

## License

MIT License - feel free to use this portfolio template for your own projects!
