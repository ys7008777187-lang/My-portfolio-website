import { Inter, Bangers, Comic_Neue, Permanent_Marker } from "next/font/google";
import "./globals.css";
import Navbar from "../components/ui/Navbar/Navbar";
import Footer from "../components/ui/Footer/Footer";
import ScrollToTop from "../components/ui/ScrollToTop/ScrollToTop";
import FlowingRibbon from "../components/ui/FlowingRibbon/FlowingRibbon";
import { ThemeProvider } from "../context/ThemeContext";
import {
  SITE_URL,
  SITE_NAME,
  CONTACT_EMAIL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
  canonicalUrl,
} from "../lib/siteConfig";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bangers = Bangers({
  variable: "--font-bangers",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const comicNeue = Comic_Neue({
  variable: "--font-comic-neue",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  variable: "--font-permanent-marker",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: "Product Designer for B2B SaaS & eCommerce",
  url: SITE_URL,
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  sameAs: [LINKEDIN_URL, INSTAGRAM_URL],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "DIT University",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Sambalpur University",
    },
  ],
  knowsAbout: [
    "Product Design",
    "UI/UX Design",
    "B2B SaaS",
    "Shopify Development",
    "eCommerce UX",
    "Design Systems",
    "QA & UX Testing",
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Yash Srivastava",
    default: "Yash Srivastava | Product Designer for B2B SaaS & eCommerce",
  },
  description:
    "Portfolio of Yash Srivastava — Product Designer and Shopify developer based in Bengaluru, India. Designing dashboards, B2B SaaS flows, and Shopify wholesale storefronts.",
  keywords: [
    "Yash Srivastava",
    "Product Designer",
    "B2B SaaS Designer",
    "Shopify Developer",
    "UI/UX Designer",
    "eCommerce UX",
    "Design Systems",
    "Bengaluru Designer",
    "Remote Product Designer",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: canonicalUrl("/"),
    siteName: "Yash Srivastava Portfolio",
    title: "Yash Srivastava | Product Designer for B2B SaaS & eCommerce",
    description:
      "I design dashboards and build Shopify stores. For GM Imports Australia, I designed, built and tested a wholesale storefront with online trade and credit applications.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Yash Srivastava — Product Designer for B2B SaaS & eCommerce",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Srivastava | Product Designer for B2B SaaS & eCommerce",
    description:
      "I design dashboards and build Shopify stores. View selected product design case studies, résumé, and Shopify work.",
    images: ["/og-image.jpg"],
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
  alternates: {
    canonical: canonicalUrl("/"),
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  category: "design",
};

export const viewport = {
  themeColor: "#1A1A1A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${bangers.variable} ${comicNeue.variable} ${permanentMarker.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var u=localStorage.getItem('theme_user_selected');var t=localStorage.getItem('theme');if(u==='true'&&(t==='light'||t==='dark')){document.documentElement.setAttribute('data-theme',t);}else{document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script src="https://t.contentsquare.net/uxa/f9a941e68d4ba.js" async></script>
        <link rel="preconnect" href="https://cdn.yashsrivastava.co.in" />
        <link rel="dns-prefetch" href="https://cdn.yashsrivastava.co.in" />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <FlowingRibbon />
          <Navbar />
          <div id="main-content">{children}</div>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
