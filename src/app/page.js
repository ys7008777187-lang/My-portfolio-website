"use client";
import Hero from "../components/home/Hero/Hero";
import Services from "../components/home/Services/Services";
import FeaturedWork from "../components/home/FeaturedWork/FeaturedWork";
import { FeaturedGraphics, FeaturedVideos } from "../components/home/FeaturedMedia/FeaturedMedia";
import AIShortFilmsTheater from "../components/home/AIShortFilmsTheater/AIShortFilmsTheater";
import ChitrangaBookcase from "../components/home/ChitrangaBookcase/ChitrangaBookcase";
import Journey from "../components/home/Journey/Journey";
import ContactCTA from "../components/home/ContactCTA/ContactCTA";


export default function Home() {
  // Analytics removed for standalone version

  return (
    <main>
      <Hero />
      <FeaturedWork />
      <FeaturedGraphics />
      <FeaturedVideos />
      <AIShortFilmsTheater sectionNumber="5." />
      <ChitrangaBookcase sectionNumber="6." />
      <Services sectionNumber="7." />
      <Journey sectionNumber="8." />
      <ContactCTA sectionNumber="9." />
    </main>
  );
}
