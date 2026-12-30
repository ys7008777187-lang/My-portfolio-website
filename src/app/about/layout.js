import { canonicalUrl } from "../../lib/siteConfig";

export const metadata = {
  title: "About",
  description:
    "About Yash Srivastava — Product Designer and Shopify Developer based in Bengaluru, India. Background across GM Imports Australia, OpenDhi, Myrik, CollegeDekho, and DIT University.",
  openGraph: {
    title: "About Yash Srivastava | Product Designer & Shopify Developer",
    description:
      "Background, experience timeline, design approach, and education of Yash Srivastava.",
    url: canonicalUrl("/about"),
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Yash Srivastava" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Yash Srivastava | Product Designer & Shopify Developer",
    description:
      "Background, experience timeline, design approach, and education of Yash Srivastava.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: canonicalUrl("/about"),
  },
};

export default function AboutLayout({ children }) {
  return <>{children}</>;
}
