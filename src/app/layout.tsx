import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_CONFIG } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pavansaipolaboina.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.name} | Developer & Data Analytics Portfolio`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Portfolio of Pavan Sai Polaboina — B.Tech CSE (AI & ML) graduate skilled in Full-Stack Development, Data Analytics, Python, SQL, Excel, and Machine Learning.",
  keywords: [
    "Pavan Sai Polaboina",
    "Developer Portfolio",
    "Computer Science Graduate",
    "Full-Stack Developer",
    "Data Analytics",
    "AI & ML",
    "Python",
    "SQL",
    "Next.js",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${SITE_CONFIG.name} Portfolio`,
    title: `${SITE_CONFIG.name} — Full-Stack Development, Data Analytics & AI/ML`,
    description:
      "Explore projects, internships, technical skills, and education of Pavan Sai Polaboina, B.Tech CSE (AI & ML) graduate.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Developer & Data Analytics Portfolio`,
    description:
      "B.Tech CSE (AI & ML) graduate building web applications, data analytics dashboards, and ML solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060913" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}else{document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
