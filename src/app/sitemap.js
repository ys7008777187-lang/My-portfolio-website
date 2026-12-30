import { canonicalUrl } from "../lib/siteConfig";
import projects from "../data/projects.json";
import posts from "../data/posts.json";

export const dynamic = "force-static";

const BUILD_DATE = new Date();

export default function sitemap() {
  const now = BUILD_DATE;
  const staticRoutes = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/product-designer", changeFrequency: "monthly", priority: 0.95 },
    { path: "/shopify-developer", changeFrequency: "monthly", priority: 0.95 },
    { path: "/resume", changeFrequency: "monthly", priority: 0.9 },
    { path: "/about", changeFrequency: "monthly", priority: 0.9 },
    { path: "/work", changeFrequency: "weekly", priority: 0.9 },
    { path: "/work/uiux", changeFrequency: "weekly", priority: 0.85 },
    { path: "/creative-studio", changeFrequency: "monthly", priority: 0.85 },
    { path: "/work/graphics", changeFrequency: "monthly", priority: 0.8 },
    { path: "/work/video-edits", changeFrequency: "monthly", priority: 0.8 },
    { path: "/blog", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
  ].map((item) => ({
    url: canonicalUrl(item.path),
    lastModified: now,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  const projectRoutes = projects.map((project) => ({
    url: canonicalUrl(`/work/${project.id}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: [10, 8, 2, 1].includes(project.id) ? 0.9 : 0.75,
  }));

  const mangaRoutes = projects.map((project) => ({
    url: canonicalUrl(`/manga/${project.id}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const blogRoutes = posts.map((post) => ({
    url: canonicalUrl(`/blog/${post.id}`),
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...projectRoutes, ...mangaRoutes, ...blogRoutes];
}
