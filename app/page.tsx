import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Challenge } from "@/components/challenge";
import { HowItWorks } from "@/components/how-it-works";
import { UseCases } from "@/components/use-cases";
import { Process } from "@/components/process";
import { FAQ } from "@/components/faq";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Challenge />
      <HowItWorks />
      <UseCases />
      <Process />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
