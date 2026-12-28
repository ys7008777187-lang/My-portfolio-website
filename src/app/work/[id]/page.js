import ClientPage from "./ClientPage";
import projects from "../../../data/projects.json";
import { canonicalUrl } from "../../../lib/siteConfig";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project could not be found.",
    };
  }

  const title = `${project.title} — ${project.category}`;
  const description =
    project.description ||
    `Case study of ${project.title} by Yash Srivastava — ${project.category}.`;

  return {
    title,
    description,
    openGraph: {
      title: `${project.title} | Yash Srivastava`,
      description,
      url: canonicalUrl(`/work/${id}`),
      type: "article",
      images: project.image
        ? [
            {
              url: project.image,
              width: 1200,
              height: 630,
              alt: `${project.title} — ${project.category}`,
            },
          ]
        : [{ url: "/og-image.jpg", width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Yash Srivastava`,
      description,
      images: project.image ? [project.image] : ["/og-image.jpg"],
    },
    alternates: {
      canonical: canonicalUrl(`/work/${id}`),
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  return <ClientPage id={id} />;
}
