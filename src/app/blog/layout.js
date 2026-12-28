import { canonicalUrl } from "../../lib/siteConfig";

export const metadata = {
  title: "Blog — Thoughts & Insights",
  description:
    "Articles by Yash Srivastava on mobile design, accessibility, design systems, and user research.",
  openGraph: {
    title: "Blog | Yash Srivastava",
    description:
      "Writing on product design, design systems, accessibility, and user research.",
    url: canonicalUrl("/blog"),
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Yash Srivastava Blog" }],
  },
  alternates: {
    canonical: canonicalUrl("/blog"),
  },
};

export default function BlogLayout({ children }) {
  return <>{children}</>;
}
