import ClientPage from "./ClientPage";
import postsData from "../../../data/posts.json";
import { canonicalUrl } from "../../../lib/siteConfig";

export async function generateStaticParams() {
  return postsData.map((post) => ({
    id: post.id.toString(),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = postsData.find((p) => p.id.toString() === id);
  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested blog article could not be found.",
    };
  }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Yash Srivastava`,
      description: post.excerpt,
      url: canonicalUrl(`/blog/${id}`),
      type: "article",
      images: post.image ? [{ url: post.image, alt: post.title }] : [{ url: "/og-image.jpg" }],
    },
    alternates: {
      canonical: canonicalUrl(`/blog/${id}`),
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  return <ClientPage id={id} />;
}
