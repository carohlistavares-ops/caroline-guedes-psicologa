import { hero, site } from "@/lib/content";
import VideoApresentacao from "./VideoApresentacao";

export default function Hero() {
  return (
    <section id="top" className="container-content pt-8 md:pt-20 pb-20 grid md:grid-cols-[1.25fr_1fr] gap-8 md:gap-12 lg:gap-16 items-center">
      <div>
        <h1 className="entra text-[2rem] md:text-[3.3rem] leading-[1.1] mb-4 md:mb-6">
          {hero.titulo}
        </h1>
        <p className="entra text-base md:text-lg text-ink/75 max-w-lg mb-6 md:mb-8" style={{ "--atraso": "110ms" } as React.CSSProperties}>
          {hero.subtitulo}
        </p>

        <div className="entra flex flex-wrap items-center gap-4" style={{ "--atraso": "220ms" } as React.CSSProperties}>
          <a
            href="#agendar"
            className="toque rounded-sm bg-brand text-card px-6 py-3.5 text-sm font-medium hover:bg-brand-dark"
          >
            {hero.cta}
          </a>
          <span className="text-xs font-semibold tracking-[0.08em] tabular-nums text-ink/70">{site.crp}</span>
        </div>
      </div>

      <div className="flutua relative">
        <div className="relative aspect-[4/5] rounded-lg bg-card border border-ink/10 overflow-hidden">
          <VideoApresentacao
            id="hero"
            src={hero.video.src}
            capa={hero.video.capa}
            alt={hero.video.alt}
            rotuloOuvir={hero.video.ouvir}
            sizes="(min-width: 768px) 45vw, 100vw"
            prioridade
          />
        </div>
      </div>
    </section>
  );
}
