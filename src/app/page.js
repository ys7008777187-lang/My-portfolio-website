import Hero from "../components/home/Hero/Hero";
import LivingVideoStrip from "../components/home/LivingVideoStrip/LivingVideoStrip";
import ExperienceLogoStrip from "../components/home/ExperienceLogoStrip/ExperienceLogoStrip";
import SelectedWork from "../components/home/SelectedWork/SelectedWork";
import HomeAbout from "../components/home/HomeAbout/HomeAbout";
import CreativeStudioPreview from "../components/home/CreativeStudioPreview/CreativeStudioPreview";
import ContactCTA from "../components/home/ContactCTA/ContactCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedWork sectionId="work" sourcePage="/" />
      <LivingVideoStrip />
      <ExperienceLogoStrip />
      <HomeAbout id="about" aboutHref="/about/" resumeHref="/resume/" />
      <CreativeStudioPreview />
      <ContactCTA sourcePage="/#contact" />
    </main>
  );
}
