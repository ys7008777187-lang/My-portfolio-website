import { Anton } from "next/font/google";
import { canonicalUrl, SITE_NAME } from "../../lib/siteConfig";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const title =
  "Creative Studio — Graphics, Video Edits, AI Short Films & Interactive Books | Yash Srivastava";
const description =
  "Explore Yash Srivastava's creative studio work: commercial graphics & packaging, Instagram video edits & reels, AI short film AZAAD — The Cage, and Chitranga interactive books.";

export const metadata = {
  title,
  description,
  alternates: { canonical: canonicalUrl("/creative-studio/") },
  openGraph: {
    title,
    description,
    url: canonicalUrl("/creative-studio/"),
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function CreativeStudioLayout({ children }) {
  return (
    <div className={anton.variable} data-studio-page="true">
      {children}
    </div>
  );
}
