import type { Metadata } from "next";
import { Inter, Poppins } from 'next/font/google';
import "./globals.css";
import { ThemeProvider, AppProvider } from "@/components/providers/ThemeProvider";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { Toaster } from "@/components/ui/Toaster";
import { SearchModal } from "@/components/ui/SearchModal";
import { Chatbot } from "@/components/ui/Chatbot";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: "--font-poppins",
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mansatomansa.org'),
  title: {
    default: "Mansa-to-Mansa | Building the Future Together",
    template: "%s | Mansa-to-Mansa"
  },
  description: "Uniting African students, students of African origin, and professionals to learn, network, and work on projects that open doors and create opportunities for all. Join our global movement of connection, collaboration, and collective growth.",
  keywords: [
    "African students",
    "networking",
    "mentorship",
    "collaboration",
    "technology",
    "innovation",
    "community",
    "professional development",
    "global movement"
  ],
  authors: [{ name: "Mansa-to-Mansa Team" }],
  creator: "Mansa-to-Mansa",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mansatomansa.org",
    title: "Mansa-to-Mansa | Building the Future Together",
    description: "Uniting African students, students of African origin, and professionals to learn, network, and work on projects that open doors and create opportunities for all.",
    siteName: "Mansa-to-Mansa",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mansa-to-Mansa - Building the Future Together",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mansa-to-Mansa | Building the Future Together",
    description: "Uniting African students, students of African origin, and professionals to learn, network, and work on projects that open doors and create opportunities for all.",
    images: ["/og-image.jpg"],
    creator: "@mansatomansa",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppProvider>
            {/* Skip to content link for accessibility */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-md font-medium transition-all duration-200"
            >
              Skip to main content
            </a>
            
            <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
              <Navigation />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            
            <ScrollToTop />
            <SearchModal />
            <Chatbot />
            <Toaster />
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
