# Recurly

<p>
  <img src="public/banner.png" alt="Recurly subscription tracker app preview" width="100%" style="border-radius: 16px;" />
</p>

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Bun](https://img.shields.io/badge/Bun-1.3-fbf0df?logo=bun&logoColor=black)](https://bun.sh/)

Recurly is a responsive landing page for an app that helps people track and manage their subscriptions. Visitors can choose an Android architecture, download the APK, and select the app version.

## Features

- Responsive landing page with server-rendered content
- Android `arm64-v8a` APK download
- Accessible download and version controls
- Download thank-you dialog with a GitHub star prompt

## Getting started

Install dependencies with Bun:

```bash
bun install
```

Start the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available commands

```bash
bun dev       # Start the development server
bun run build # Build for production
bun start     # Start the production server
bun run lint  # Run ESLint
```

The downloadable APK is served from `public/recurly-arm64-v8a.apk`.
