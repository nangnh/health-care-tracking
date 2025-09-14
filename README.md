## Arent Health Care Web Application

A modern health care web application built with Next.js App Router, TailwindCSS, and ShadCN UI.
The app helps users track meals, exercises, and personal diaries to maintain a healthy lifestyle.

## Environment Setup

```
* Node.js version v20.18.1 or higher
* npm version 10.8.2 or higher
* nvm version 0.40.1 or higher
* React version 19.1.0
* Nextjs version 15.5.3
```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Hiragino Kaku Gothic Pro](https://fonts.adobe.com/fonts/hiragino-kaku-gothic-pron), a font family for Hiragino.

## Features

* Meals tracking with pagination and filters

* Exercise tracking with duration and calories burned

* Daily diary entries with long descriptions

* Responsive UI using TailwindCSS and ShadCN UI

* Mock APIs for meals, exercises, and diaries

## Project Structure

The project is structured as follows:
```
ARENT-HEALTH-CARE-APP
├── public/               # Static assets
├── src/
│   ├── app/
│   │   ├── (auth)/       # Authentication pages
│   │   ├── (main)/       # Main application pages (top page, my record, etc.)
│   │   ├── (public)/     # Public pages (column page, etc.)
│   │   ├── api/          # API routes
│   │   ├── favicon.ico
│   │   ├── fonts.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── components/       # Reusable UI components
│   │   ├── ui/           # UI components
│   │   ├── icons/        # Icon components
│   │   ├── layout/       # Layout components
│   │   └── page/        # page components
│   ├── lib/              # Utility functions / helpers
│   └── styles/           # Custom styles (CSS/SCSS)
├── .gitignore
├── components.json
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

## Learn More

To learn more about Next.js, take a look at the following resources:

Next.js Documentation
 – learn about Next.js features and API.

Learn Next.js
 – an interactive Next.js tutorial.

You can check out the Next.js GitHub repository
 for more information.

## Deployment

The easiest way to deploy your Next.js app is to use the Vercel Platform
.
Check out the Next.js deployment documentation
 for more details.