import { trajetoria } from "@/lib/content";
import ThreadLine from "./ThreadLine";

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="grao bg-brand-dark text-paper py-20">
      <div className="container-content">
        <h2 className="text-4xl md:text-5xl mb-4 text-paper">{trajetoria.titulo}</h2>
        <p className="revela text-paper/80 max-w-2xl mb-14">{trajetoria.intro}</p>

        <div className="relative max-w-2xl pl-12">
          <ThreadLine />

          <ol className="space-y-10">
            {trajetoria.linha.map((item) => (
              <li key={item.titulo} className="revela-lado relative">
                <span
                  className="ponto absolute -left-[35px] top-3 w-3 h-3 rounded-full bg-ouro"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-2xl mb-2 text-paper">{item.titulo}</h3>
                  <p className="text-paper/80 leading-relaxed">{item.texto}</p>
                  {"link" in item && item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="toque mt-5 inline-flex items-center gap-2 rounded-sm border border-ouro/60 px-4 py-2 text-sm font-semibold text-ouro hover:bg-ouro hover:text-brand-dark"
                    >
                      {item.link.label} <span className="seta">↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}
