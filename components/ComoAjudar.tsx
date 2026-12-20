import { comoAjudar } from "@/lib/content";

// Fala com quem procura atendimento: as questões que ela acompanha, sem
// promessa de resultado (Código de Ética, art. 20, alínea "e").
export default function ComoAjudar() {
  return (
    <section id="como-ajudar" className="container-content py-20 border-t border-ink/10">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <div>
          <h2 className="text-4xl md:text-5xl mb-4">{comoAjudar.titulo}</h2>
          <p className="text-ink/75 leading-relaxed max-w-sm">{comoAjudar.intro}</p>
          <a
            href="#agendar"
            className="mt-6 inline-flex font-semibold text-brand underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
          >
            {comoAjudar.cta}
          </a>
        </div>

        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {comoAjudar.temas.map((t) => (
            <li key={t.titulo} className="tema revela">
              <h3 className="text-2xl mb-1.5">{t.titulo}</h3>
              <p className="text-ink/75 leading-relaxed">{t.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
