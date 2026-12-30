import { canonicalUrl } from "../../lib/siteConfig";

export const metadata = {
  title: {
    default: "Work & Archive",
    template: "%s | Yash Srivastava",
  },
  description:
    "Full portfolio archive by Yash Srivastava — UI/UX case studies, Shopify B2B work, graphics, packaging, video edits, and interactive books.",
  openGraph: {
    title: "Work & Archive | Yash Srivastava",
    description:
      "Explore UI/UX case studies, Shopify B2B storefronts, and creative studio archives.",
    url: canonicalUrl("/work"),
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Work by Yash Srivastava" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work & Archive | Yash Srivastava",
    description:
      "Explore UI/UX case studies, Shopify B2B storefronts, and creative studio archives.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: canonicalUrl("/work"),
  },
};

export default function WorkLayout({ children }) {
  return <>{children}</>;
}
