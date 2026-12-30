import { canonicalUrl } from "../../../lib/siteConfig";

export const metadata = {
  title: "Graphics, Packaging & Brand Artwork",
  description:
    "Menu boards, chemical labels, carton dielines, brand identity, print catalogues, social campaigns, and Chitranga comics by Yash Srivastava.",
  openGraph: {
    title: "Graphics & Artwork | Yash Srivastava",
    description:
      "Commercial packaging, display menus, product labels, catalogues, and visual design archive.",
    url: canonicalUrl("/work/graphics"),
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Graphics & Artwork by Yash Srivastava" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Graphics & Artwork | Yash Srivastava",
    description:
      "Commercial packaging, display menus, product labels, catalogues, and visual design archive.",
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: canonicalUrl("/work/graphics") },
};

export default function GraphicsLayout({ children }) {
  return <>{children}</>;
}
