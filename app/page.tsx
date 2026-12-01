import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { Faq } from "@/components/site/Faq";
import { Hero } from "@/components/site/Hero";
import { ProcessAbout } from "@/components/site/ProcessAbout";
import { Services } from "@/components/site/Services";
import { Standards } from "@/components/site/Standards";
import { Work } from "@/components/site/Work";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <ProcessAbout />
      <Engagements />
      <Standards />
      <Faq />
      <ContactCta />
    </>
  );
}
