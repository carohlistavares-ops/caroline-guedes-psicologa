import { duvidas } from "@/lib/content";

// Perguntas que abrem ao toque (<details>, funciona sem JavaScript).
export default function Duvidas() {
  return (
    <section id="duvidas" className="container-content py-20">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <h2 className="text-4xl md:text-5xl">{duvidas.titulo}</h2>

        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {duvidas.perguntas.map((d) => (
            <details key={d.pergunta} className="duvida revela group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {d.pergunta}
                <span
                  className="text-xl leading-none text-brand transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 pr-8 text-ink/75 leading-relaxed">{d.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
