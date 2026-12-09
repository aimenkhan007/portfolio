import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Capabilities from "@/components/Capabilities";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { profile, site, skills } from "@/data/profile";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: site.description,
    email: `mailto:${profile.email}`,
    telephone: profile.phoneE164,
    url: site.url,
    image: profile.avatar ? `${site.url}${profile.avatar}` : undefined,
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    knowsAbout: skills.flatMap((g) => g.items).slice(0, 24),
    sameAs: Object.values(profile.socials),
  };

  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Capabilities />
        <Projects />
        <Experience />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
