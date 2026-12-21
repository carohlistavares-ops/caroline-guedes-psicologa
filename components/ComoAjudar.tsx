import { comoAjudar } from "@/lib/content";
import Holofote from "./Holofote";

// Fala com quem procura atendimento: as questões que ela acompanha, sem
// promessa de resultado (Código de Ética, art. 20, alínea "e").
export default function ComoAjudar() {
  return (
    <section id="como-ajudar" className="container-content py-20 border-t border-ink/10">
      <Holofote />
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <div>
          <h2 className="text-4xl md:text-5xl">{comoAjudar.titulo}</h2>
          <a
            href="#agendar"
            className="mt-8 inline-flex font-semibold text-brand underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
          >
            {comoAjudar.cta}
          </a>
        </div>

        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {comoAjudar.temas.map((t) => (
            <li key={t.titulo} className="tema holofote revela">
              <div className="tema-flutua">
                <h3 className="text-2xl mb-1.5">{t.titulo}</h3>
                <p className="text-ink/75 leading-relaxed">{t.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
