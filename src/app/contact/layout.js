import { canonicalUrl } from "../../lib/siteConfig";

export const metadata = {
  title: "Contact Yash",
  description:
    "Have a role or project in mind? Reach out to Yash Srivastava for remote product design roles, Shopify B2B storefronts, or UX projects.",
  openGraph: {
    title: "Contact Yash Srivastava | Product Designer & Shopify Developer",
    description:
      "Reach out for international remote product design roles or Shopify and UX projects.",
    url: canonicalUrl("/contact"),
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Contact Yash Srivastava" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Yash Srivastava | Product Designer & Shopify Developer",
    description:
      "Reach out for international remote product design roles or Shopify and UX projects.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: canonicalUrl("/contact"),
  },
};

export default function ContactLayout({ children }) {
  return <>{children}</>;
}
