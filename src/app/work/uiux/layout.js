import { canonicalUrl } from "../../../lib/siteConfig";

export const metadata = {
  title: "UI/UX & Product Case Studies",
  description:
    "Product design and Shopify B2B case studies by Yash Srivastava — GM Imports Australia, Campus Bites, Myrik, ADT Solution, Bhaiyaa, WORQ, and Basecamp.",
  openGraph: {
    title: "UI/UX & Product Case Studies | Yash Srivastava",
    description:
      "Product design and Shopify B2B case studies covering dashboards, wholesale stores, mobile apps, and design systems.",
    url: canonicalUrl("/work/uiux"),
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "UI/UX Case Studies by Yash Srivastava" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "UI/UX & Product Case Studies | Yash Srivastava",
    description:
      "Product design and Shopify B2B case studies covering dashboards, wholesale stores, mobile apps, and design systems.",
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: canonicalUrl("/work/uiux") },
};

export default function UIUXLayout({ children }) {
  return <>{children}</>;
}
