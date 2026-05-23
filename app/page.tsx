import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyGermany } from "@/components/WhyGermany";
import { Services } from "@/components/Services";
import { Universities } from "@/components/Universities";
import { Journey } from "@/components/Journey";
import { Stories } from "@/components/Stories";
import { GermanyLife } from "@/components/GermanyLife";
import { EligibilityChecker } from "@/components/EligibilityChecker";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Navbar />
        <Hero />
        <WhyGermany />
        <Services />
        <Universities />
        <Journey />
        <Stories />
        <GermanyLife />
        <EligibilityChecker />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
