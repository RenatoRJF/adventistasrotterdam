import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { QuickInfo } from "@/components/quick-info";
import { About } from "@/components/about";
import { VisitUs } from "@/components/visit-us";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <QuickInfo />
      <About />
      <VisitUs />
      <Footer />
    </>
  );
}
