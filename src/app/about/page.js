import styles from "./page.module.css";
import AboutComic from "../../components/about/AboutComic/AboutComic";
import Education from "../../components/about/Education/Education";
import Philosophy from "../../components/about/Philosophy/Philosophy";
import ContactCTA from "../../components/home/ContactCTA/ContactCTA";

export default function About() {
  return (
    <main className={styles.main}>
      <AboutComic />
      <Education />
      <Philosophy />
      <ContactCTA />
    </main>
  );
}
