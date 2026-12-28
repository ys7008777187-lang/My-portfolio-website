import { canonicalUrl, SITE_NAME } from "../../lib/siteConfig";

const title = "Résumé — Yash Srivastava | Product Designer & Shopify Developer";
const description =
  "Printable HTML résumé for Yash Srivastava: Product Designer for B2B SaaS & eCommerce, remote experience with GM Imports Australia, internships at OpenDhi, Myrik & CollegeDekho, M.Des DIT University.";

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl("/resume/") },
  openGraph: {
    title,
    description,
    url: canonicalUrl("/resume/"),
    siteName: SITE_NAME,
    type: "profile",
  },
};

export default function ResumeLayout({ children }) {
  return children;
}
