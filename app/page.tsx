import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Trajetoria from "@/components/Trajetoria";
import Curso from "@/components/Curso";
import Consultorio from "@/components/Consultorio";
import Agendamento from "@/components/Agendamento";
import RedesSociais from "@/components/RedesSociais";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Trajetoria />
        <Agendamento />
        <Consultorio />
        <Curso />
        <RedesSociais />
      </main>
      <Footer />
    </>
  );
}
