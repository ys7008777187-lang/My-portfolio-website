import WorkIssue from "../../components/WorkIssue/WorkIssue";
import ContactCTA from "../../components/home/ContactCTA/ContactCTA";
import projectsData from "../../data/projects.json";
import { graphicsProjects } from "../../data/graphicsProjects";
import { allVideos } from "../../data/videoProjects";
import styles from "./page.module.css";

export default function WorkPage() {
  const uiuxCount = Array.isArray(projectsData)
    ? projectsData.filter((p) => p.status === "Published").length
    : 0;

  return (
    <main className={styles.main}>
      <WorkIssue
        counts={{
          uiux: uiuxCount,
          graphics: graphicsProjects.length,
          video: allVideos.length,
        }}
      />
      <div className={styles.ctaSection}>
        <ContactCTA sourcePage="/work/" />
      </div>
    </main>
  );
}
