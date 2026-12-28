import { canonicalUrl, SITE_NAME } from "../../lib/siteConfig";

const title = "Shopify B2B Developer & UX Designer — Yash Srivastava";
const description =
  "Wholesale Shopify storefronts, catalogue navigation, online trade onboarding, digital credit applications, and mobile UX QA reviews. Flagship client work: GM Imports Australia.";

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl("/shopify-developer/") },
  openGraph: {
    title,
    description,
    url: canonicalUrl("/shopify-developer/"),
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function ShopifyDeveloperLayout({ children }) {
  return children;
}
