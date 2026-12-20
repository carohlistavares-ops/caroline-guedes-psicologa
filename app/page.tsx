import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ComoAjudar from "@/components/ComoAjudar";
import Sobre from "@/components/Sobre";
import Trajetoria from "@/components/Trajetoria";
import Consultorio from "@/components/Consultorio";
import Agendamento from "@/components/Agendamento";
import Duvidas from "@/components/Duvidas";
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
        <Agendamento />
        <Duvidas />
        <Consultorio />
        <RedesSociais />
      </main>
      <Footer />
    </>
  );
}
