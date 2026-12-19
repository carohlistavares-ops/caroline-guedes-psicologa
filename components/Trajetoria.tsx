import { trajetoria } from "@/lib/content";
import ThreadLine from "./ThreadLine";

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="bg-brand-dark text-paper py-20">
      <div className="container-content">
        <h2 className="text-4xl md:text-5xl mb-4 text-paper">{trajetoria.titulo}</h2>
        <p className="text-paper/80 max-w-2xl mb-14">{trajetoria.intro}</p>

        <div className="relative pl-12 md:pl-0">
          <ThreadLine />

          <ol className="space-y-14">
            {trajetoria.linha.map((item, i) => (
              <li
                key={item.titulo}
                className="relative md:grid md:grid-cols-2 md:gap-16"
              >
                <span
                  className="absolute -left-[34px] md:left-1/2 md:-translate-x-1/2 top-1 w-3 h-3 rounded-full bg-ouro"
                  aria-hidden="true"
                />
                <div className={i % 2 === 1 ? "md:col-start-2" : ""}>
                  <span className="text-sm font-semibold tabular-nums text-ouro">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl mt-1 mb-2 text-paper">{item.titulo}</h3>
                  <p className="text-paper/80 leading-relaxed">{item.texto}</p>
                  {"link" in item && item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-sm border border-ouro/60 px-4 py-2 text-sm font-semibold text-ouro hover:bg-ouro hover:text-brand-dark transition-colors"
                    >
                      {item.link.label} ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-16 max-w-2xl text-paper/85 border-t border-paper/15 pt-8">
          {trajetoria.fechamento}
        </p>
      </div>
    </section>
  );
}
