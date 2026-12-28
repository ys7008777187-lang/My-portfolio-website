import { canonicalUrl, SITE_NAME } from "../../lib/siteConfig";

const title = "Yash Srivastava — Product Designer for B2B SaaS & eCommerce (Remote)";
const description =
  "Recruiter overview for Yash Srivastava: four featured case studies, verified role timeline, M.Des DIT University, remote B2B SaaS & Shopify experience, printable résumé, and direct contact.";

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl("/product-designer/") },
  openGraph: {
    title,
    description,
    url: canonicalUrl("/product-designer/"),
    siteName: SITE_NAME,
    type: "profile",
  },
};

export default function ProductDesignerLayout({ children }) {
  return children;
}
