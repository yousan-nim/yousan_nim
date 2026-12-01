import { ContactFooter } from "@/components/site/ContactFooter";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ProcessAbout } from "@/components/site/ProcessAbout";
import { Services } from "@/components/site/Services";
import { Work } from "@/components/site/Work";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Services />
        <Work />
        <ProcessAbout />
      </main>
      <ContactFooter />
    </>
  );
}
