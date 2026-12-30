import { canonicalUrl, SITE_NAME } from "../../lib/siteConfig";

const title = "Shopify B2B Developer & UX Designer";
const description =
  "Wholesale Shopify storefronts, catalogue navigation, online trade onboarding, digital credit applications, and mobile UX QA reviews by Yash Srivastava. Flagship client work: GM Imports Australia.";

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl("/shopify-developer/") },
  openGraph: {
    title: `${title} — Yash Srivastava`,
    description,
    url: canonicalUrl("/shopify-developer/"),
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Shopify B2B Developer — Yash Srivastava" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} — Yash Srivastava`,
    description,
    images: ["/og-image.jpg"],
  },
};

export default function ShopifyDeveloperLayout({ children }) {
  return children;
}
