import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CustomCursor } from "@/components/custom-cursor";

const displayFont = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-normal.woff2",
      weight: "400 600",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-italic.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const sansFont = localFont({
  src: [
    {
      path: "./fonts/dm-sans-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = localFont({
  src: [
    {
      path: "./fonts/space-mono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/space-mono-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://zenithdigitalstudio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zenith Video Editing — Commercial & Retention Post-Production Studio",
    template: "%s | Zenith Video Editing",
  },
  description:
    "Zenith Video Editing is a premium post-production studio crafting commercial ads, high-retention YouTube longform, and 9:16 vertical reels for elite creators and brands.",
  applicationName: "Zenith Video Editing",
  category: "Video Editing & Post-Production Agency",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Zenith Video Editing",
    "Zenith Video Editing Studio",
    "Zenith video editor",
    "Zenith Edits",
    "Zenith Digital Studio",
    "Zenith",
    "Zenith Studio",
    "Commercial Video Editor",
    "Retention YouTube Editor",
    "Short-Form Reels Editor",
    "Color Grading & Post-Production",
    "After Effects & Premiere Pro Specialist",
    "video editing agency",
    "high retention video editor",
    "reels video editing",
    "youtube video editing service",
    "short-form video agency",
    "talking head video editing",
    "commercial post-production",
    "motion graphics",
    "sound design",
    "foley audio architecture",
    "podcast video editor",
  ],
  authors: [{ name: "Zenith Video Editing", url: siteUrl }],
  creator: "Zenith Video Editing",
  publisher: "Zenith Video Editing",
  openGraph: {
    title: "Zenith Video Editing — Commercial & Retention Post-Production Studio",
    description:
      "Premium commercial video editing, high-retention YouTube longform, and 9:16 vertical reels engineered for watch time and brand prestige.",
    url: siteUrl,
    type: "website",
    locale: "en_US",
    siteName: "Zenith Video Editing",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zenith Video Editing Studio — Every Frame Has A Purpose",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenith Video Editing — Commercial & Retention Post-Production Studio",
    description:
      "Premium commercial video editing, high-retention YouTube longform, and 9:16 vertical reels engineered for watch time and brand prestige.",
    images: ["/og-image.jpg"],
    creator: "@zenith.edits",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "MufU9KtA9LooaSDymDxcVOepNiLXAPkYbGZJrbM-vyc",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sansFont.variable} ${displayFont.variable} ${monoFont.variable} dark scroll-smooth`}
    >
      <head>
        <meta
          name="google-site-verification"
          content={
            process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
            "MufU9KtA9LooaSDymDxcVOepNiLXAPkYbGZJrbM-vyc"
          }
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="thumbnail" content={`${siteUrl}/og-image.jpg`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (sessionStorage.getItem('zenith_preloader_shown') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                  document.documentElement.classList.add('zenith-skip-preloader');
                }
              } catch (e) {}

              // Failsafe: safely hide preloader without removing DOM nodes so React reconciliation never fails
              (function() {
                function dismissPreloader() {
                  try {
                    sessionStorage.setItem('zenith_preloader_shown', 'true');
                  } catch (e) {}
                  var pre = document.getElementById('zenith-preloader');
                  if (pre) {
                    pre.style.transition = 'opacity 0.4s ease, visibility 0.4s ease';
                    pre.style.opacity = '0';
                    pre.style.pointerEvents = 'none';
                    setTimeout(function() {
                      if (pre) {
                        pre.style.display = 'none';
                      }
                    }, 450);
                  }
                }

                // Global failsafe timer (if React or main thread ever freezes)
                setTimeout(dismissPreloader, 2500);
              })();
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#090909] text-[#F5F0E8] min-h-screen selection:bg-[#C49A5A] selection:text-[#090909] antialiased font-sans relative"
      >
        {/* Subtle fixed SVG film grain noise overlay */}
        <div className="bg-film-grain" aria-hidden="true" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
