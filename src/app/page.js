
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Services from "@/components/Services";
import Process from "@/components/Process";
import BudgetChat from "@/components/BudgetChat";
import FloatingNavbar from "@/components/FloatingNavbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Benefits />
        <Services />
        <Process />
        <BudgetChat />
      </main>

      <Footer />

      <FloatingNavbar />
      <WhatsAppButton />
    </>
  );
}
