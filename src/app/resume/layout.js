import { canonicalUrl, SITE_NAME } from "../../lib/siteConfig";

const title = "Résumé — Product Designer & Shopify Developer";
const description =
  "Printable HTML résumé for Yash Srivastava: Product Designer for B2B SaaS & eCommerce, remote experience with GM Imports Australia, internships at OpenDhi, Myrik & CollegeDekho, M.Des DIT University.";

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl("/resume/") },
  openGraph: {
    title: `${title} | Yash Srivastava`,
    description,
    url: canonicalUrl("/resume/"),
    siteName: SITE_NAME,
    type: "profile",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Yash Srivastava Résumé" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Yash Srivastava`,
    description,
    images: ["/og-image.jpg"],
  },
};

export default function ResumeLayout({ children }) {
  return children;
}
