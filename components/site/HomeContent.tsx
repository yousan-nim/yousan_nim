import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { Faq } from "@/components/site/Faq";
import { Hero } from "@/components/site/Hero";
import { ProcessAbout } from "@/components/site/ProcessAbout";
import { Services } from "@/components/site/Services";
import { Standards } from "@/components/site/Standards";
import { Work } from "@/components/site/Work";
import type { Locale } from "@/data/i18n-common";

export function HomeContent({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <Services locale={locale} />
      <Work locale={locale} />
      <ProcessAbout locale={locale} />
      <Engagements locale={locale} />
      <Standards locale={locale} />
      <Faq locale={locale} />
      <ContactCta locale={locale} />
    </>
  );
}
