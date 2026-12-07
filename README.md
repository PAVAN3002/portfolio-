# Pavan Sai Polaboina — Developer & Data Analytics Portfolio

A modern, responsive personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, designed for dark-mode clarity with a light-mode toggle and seamless Vercel deployment.

## Features

- **Dark Mode Default + Theme Toggle**: Zero-flash theme switching persisted in `localStorage`.
- **Responsive Sticky Navigation**: Desktop nav with active section highlighting, theme toggle, resume download, and accessible mobile menu.
- **Hero & Developer Profile Card**: Animated interest highlights, primary CTAs (`View My Projects`, `Download Resume`), and social links.
- **About, Skills & Projects**: Honest skill categorization, downloadable PDF resume, project thumbnails, verified GitHub/Live Demo links, and an accessible `View Details` modal.
- **Experience & Education**: Internship timeline, academic history, and clearly labeled Cisco course completion certificates.
- **Serverless Contact Form**: Client-side validation, loading/success/error states, optional Resend or Webhook delivery via Next.js Route Handler (`/api/contact`), and automatic `mailto:` fallback when server keys are not configured.
- **SEO & Accessibility**: Custom SVG favicon, dynamic Open Graph image (`/opengraph-image`), custom 404 page, smooth scrolling, and Back-to-Top button.

## Project Structure

```text
├── public/
│   ├── images/projects/        # Project SVG thumbnails
│   └── resume/                 # Downloadable PDF resume
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts # Vercel-compatible serverless contact handler
│   │   ├── globals.css          # Theme tokens & utility classes
│   │   ├── icon.svg             # Custom favicon
│   │   ├── layout.tsx           # Root layout, SEO metadata, anti-FOUC script
│   │   ├── not-found.tsx        # Custom 404 page
│   │   ├── opengraph-image.tsx  # Dynamic Open Graph preview image
│   │   └── page.tsx             # Main portfolio page
│   ├── components/              # Modular UI & section components
│   └── data/
│       └── portfolio.ts         # Centralized portfolio data
├── .env.example
├── next.config.ts
└── package.json
```

## Installation & Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional)**
   Copy `.env.example` to `.env.local` if you want to customize the email address or enable Resend email delivery:
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run lint & production build checks**
   ```bash
   npm run lint
   npm run build
   ```

## Uploading to GitHub

```bash
git add .
git commit -m "Build developer portfolio with Next.js, TypeScript, and Tailwind CSS"
git branch -M main
git remote add origin https://github.com/PAVAN3002/<your-repo-name>.git
git push -u origin main
```

## Deploying to Vercel

1. Push your repository to GitHub (steps above).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New... → Project** and import your portfolio repository.
4. Leave the framework preset as **Next.js** (default build command: `npm run build`).
5. Under **Environment Variables**, optionally add:
   - `NEXT_PUBLIC_CONTACT_EMAIL` (e.g., `pavansaipolaboina@gmail.com`)
   - `NEXT_PUBLIC_SITE_URL` (your deployed `https://...vercel.app` URL)
   - `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (optional, for automated contact form emails)
6. Click **Deploy**. Vercel will build and host the portfolio automatically on every push to `main`.
