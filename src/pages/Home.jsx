import Hero from "../sections/Hero";
import FeaturedProperties from "../sections/FeaturedProperties";
import AboutSection from "../sections/AboutSection";
import ProjectShowcase from "../sections/ProjectShowcase";
import ThreeDShowcase from "../sections/ThreeDShowcase";
import Testimonials from "../sections/Testimonials";
import ContactSection from "../sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <AboutSection />
      <ProjectShowcase />
      <ThreeDShowcase />
      <Testimonials />
      <ContactSection />
    </>
  );
}