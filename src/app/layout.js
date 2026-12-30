import { Inter, Bangers, Comic_Neue, Permanent_Marker } from "next/font/google";
import "./globals.css";
import "../components/home/SelectedWork/selected-work.css";
import "../components/home/HomeAbout/home-about.css";
import "../components/about/AboutComic/about-comic.css";
import "../components/about/Education/education.css";
import SiteChrome from "../components/ui/SiteChrome/SiteChrome";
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

const cdnOrigin = (process.env.NEXT_PUBLIC_ASSET_CDN || "").trim();
const hasExternalCdn = /^https?:\/\//i.test(cdnOrigin);

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#yash-srivastava`,
      name: SITE_NAME,
      alternateName: ["Yash Srivastava Designer", "Chitranga", "yashsrivastava.co.in"],
      jobTitle: "Product Designer for B2B SaaS & eCommerce",
      description:
        "Yash Srivastava is a Product Designer, UI/UX Designer, Shopify B2B Developer, Graphic Designer, and AI Creative Director based in Bengaluru, India.",
      url: canonicalUrl("/"),
      image: `${SITE_URL}/about-comic/assets/art/yash.webp`,
      email: `mailto:${CONTACT_EMAIL}`,
      telephone: "+91-7008777187",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      sameAs: [LINKEDIN_URL, INSTAGRAM_URL],
      worksFor: [
        {
          "@type": "Organization",
          name: "GM Imports Australia",
          url: "https://gmimportsgroup.com.au/",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Lovely Professional University (LPU)",
        },
      ],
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
        "Graphic Design",
        "AI Creative Direction",
        "Digital Marketing",
        "SEO",
        "Motion Graphics",
        "QA & UX Testing",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: canonicalUrl("/"),
      name: SITE_NAME,
      alternateName: "Yash Srivastava Portfolio",
      description:
        "Official portfolio of Yash Srivastava — Product Designer for B2B SaaS & eCommerce, Shopify developer, graphic designer, and AI creative director.",
      publisher: { "@id": `${SITE_URL}/#yash-srivastava` },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: canonicalUrl("/"),
      name: "Yash Srivastava | Product Designer for B2B SaaS & eCommerce",
      mainEntity: { "@id": `${SITE_URL}/#yash-srivastava` },
      about: { "@id": `${SITE_URL}/#yash-srivastava` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Yash Srivastava",
    default: "Yash Srivastava | Product Designer for B2B SaaS & eCommerce",
  },
  description:
    "Official portfolio of Yash Srivastava — Product Designer, UI/UX Designer & Shopify Developer in Bengaluru, India. Designing B2B SaaS dashboards, wholesale storefronts, brand graphics & motion.",
  keywords: [
    "Yash Srivastava",
    "Yash Srivastava portfolio",
    "Yash Srivastava Product Designer",
    "Yash Srivastava UI UX Designer",
    "Yash Srivastava Shopify",
    "yashsrivastava.co.in",
    "Chitranga",
    "B2B SaaS Designer",
    "Shopify Developer",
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
            __html: `document.documentElement.setAttribute('data-theme','dark');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
        <script src="https://t.contentsquare.net/uxa/f9a941e68d4ba.js" async></script>
        {hasExternalCdn && (
          <>
            <link rel="preconnect" href={cdnOrigin} />
            <link rel="dns-prefetch" href={cdnOrigin} />
          </>
        )}
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
