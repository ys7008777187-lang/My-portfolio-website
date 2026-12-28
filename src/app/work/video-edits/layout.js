import { canonicalUrl } from "../../../lib/siteConfig";

export const metadata = {
  title: "Video Edits & Motion Reels",
  description:
    "Commercial product reels, brand campaigns for GM Imports Australia, AI visual stories, and motion design work by Yash Srivastava.",
  openGraph: {
    title: "Video Edits & Motion Reels | Yash Srivastava",
    description:
      "Commercial reels, motion graphics, and AI-produced visual storytelling.",
    url: canonicalUrl("/work/video-edits"),
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Video Edits by Yash Srivastava" }],
  },
  alternates: { canonical: canonicalUrl("/work/video-edits") },
};

export default function VideoEditsLayout({ children }) {
  return <>{children}</>;
}
