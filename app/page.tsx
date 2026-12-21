import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ComoAjudar from "@/components/ComoAjudar";
import Sobre from "@/components/Sobre";
import Trajetoria from "@/components/Trajetoria";
import Consultorio from "@/components/Consultorio";
import Agendamento from "@/components/Agendamento";
import Duvidas from "@/components/Duvidas";
import Fecho from "@/components/Fecho";
import BarraWhatsapp from "@/components/BarraWhatsapp";
import RedesSociais from "@/components/RedesSociais";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ComoAjudar />
        <Sobre />
        <Trajetoria />
        <Consultorio />
        <Agendamento />
        <Duvidas />
        <Fecho />
        <RedesSociais />
      </main>
      <Footer />
      <BarraWhatsapp />
    </>
  );
}
