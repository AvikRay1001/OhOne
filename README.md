# O(1) - Landing Page

A production-ready Next.js 14 landing page for O(1), a SaaS product for DSA interview preparation.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with fonts
│   ├── page.tsx         # Main landing page
│   └── globals.css      # Global styles
├── components/
│   └── sections/        # Landing page sections
│       ├── Hero.tsx
│       ├── SocialProof.tsx
│       ├── WhyOOne.tsx
│       ├── FeatureBlocks.tsx
│       ├── AnalyticsPreview.tsx
│       ├── FAQ.tsx
│       └── FinalCTA.tsx
└── tailwind.config.ts   # Tailwind configuration
```

## Design System

- **Colors**: Black and white only (grayscale via opacity)
- **Fonts**: Inter (primary), Space Grotesk (display)
- **Responsive**: Mobile-first design
- **Animations**: Subtle Framer Motion fade-up animations

## Build

```bash
npm run build
```

## Production

```bash
npm start
```

