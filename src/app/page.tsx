import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Skills from "@/components/home/Skills";
import Experience from "@/components/home/Experience";
import ContactForm from "@/components/forms/ContactForm";

export default function Home() {
  return (
    <>
      {/* First impression intro banner */}
      <Hero />
      
      {/* Refined operator bio profile dossier */}
      <About />
      
      {/* Featured projects display */}
      <FeaturedProjects />
      
      {/* Capability matrix details */}
      <Skills />
      
      {/* Academic and work trajectory timeline */}
      <Experience />
      
      {/* Contact signal transmitter form console */}
      <ContactForm />
    </>
  );
}


