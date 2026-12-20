import { agendamento, consultorio, site } from "@/lib/content";
import { enderecoLinha, mapaComoChegar, mapaEmbed } from "@/lib/mapa";
import { linkWhatsapp } from "@/lib/whatsapp";
import BotaoWhatsapp from "./BotaoWhatsapp";

export default function Consultorio() {
  const e = site.endereco;

  return (
    <section id="consultorio" className="container-content py-20 border-t border-ink/10">
      <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 md:gap-14 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl mb-4">{consultorio.titulo}</h2>
          <p className="revela text-ink/75 leading-relaxed mb-8 max-w-md">{consultorio.texto}</p>

          {/* Primeiro o local (prédio e sala), depois a rua. */}
          <address className="revela not-italic mb-8 flex items-start gap-3">
            <IconeLocal />
            <span>
              <span className="block font-display font-medium text-2xl text-ink leading-tight">
                {e.local} · {e.sala}
              </span>
              <span className="block mt-1 text-ink/75">{enderecoLinha}</span>
              <span className="block mt-1 text-sm text-ink/70">{e.referencia}</span>
              <a
                href={`tel:${site.telefone.replace(/[^+\d]/g, "")}`}
                className="fio mt-3 inline-block font-semibold text-ink/85 hover:text-brand tabular-nums"
              >
                {site.telefoneExibicao}
              </a>
            </span>
          </address>

          <p className="revela mb-6 inline-flex items-center gap-2 rounded-full bg-card border border-ink/10 px-4 py-2 text-sm font-semibold text-ink/80">
            <IconeCalendario />
            {consultorio.aviso}
          </p>

          <div className="revela flex flex-wrap gap-3">
            <BotaoWhatsapp
              href={linkWhatsapp(agendamento.whatsapp.presencial.mensagem)}
              rotulo={consultorio.agendar}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-brand bg-brand text-card px-5 py-3 text-sm font-medium hover:bg-brand-dark hover:border-brand-dark"
            />
            <a
              href={mapaComoChegar}
              target="_blank"
              rel="noopener noreferrer"
              className="toque inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-brand text-brand px-5 py-3 text-sm font-medium hover:bg-brand hover:text-card"
            >
              {consultorio.comoChegar} <span className="seta">↗</span>
            </a>
          </div>
        </div>

        <div className="revela-mapa relative aspect-[4/3] rounded-lg overflow-hidden border border-ink/10 bg-card">
          {/* Aparece só se o mapa não carregar (bloqueador, sem internet). */}
          <a
            href={mapaComoChegar}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-ink/70 underline underline-offset-4"
          >
            {consultorio.mapaIndisponivel}
          </a>
          <iframe
            src={mapaEmbed}
            title={consultorio.mapaTitulo}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.15)_saturate(0.85)]"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function IconeCalendario() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

function IconeLocal() {
  return (
    <svg viewBox="0 0 24 24" className="mt-1 h-6 w-6 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
