import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { agendamento } from "@/lib/content";
import { linkWhatsapp } from "@/lib/whatsapp";

// Banner de ponta a ponta com a foto real do consultório. O cartão fica
// encostado à esquerda, sobre a parede livre. No desktop a foto é
// aproximada a partir da direita (origin-right), para as poltronas
// crescerem sem passar por baixo do cartão. Se a imagem ainda não existir
// em /public, o banner usa só o tom escuro da marca (verificado no build,
// já que este é um componente de servidor).
const temImagem = existsSync(join(process.cwd(), "public", agendamento.banner));

export default function Agendamento() {
  return (
    <section id="agendar" className="relative overflow-hidden bg-brand-dark">
      {temImagem && (
        <Image
          src={agendamento.banner}
          alt={agendamento.bannerAlt}
          fill
          sizes="100vw"
          className="object-cover object-[62%_60%] lg:object-[15%_60%] xl:object-[62%_60%] xl:origin-[100%_75%] xl:scale-[1.06] 2xl:scale-[1.14]"
        />
      )}

      <div className="relative flex min-h-[560px] items-center px-6 py-16 md:px-12 md:py-12 xl:px-16">
        <div className="w-full max-w-md lg:max-w-sm 2xl:max-w-md rounded-lg bg-paper/95 p-8 shadow-sm backdrop-blur-sm md:p-10">
          <h2 className="text-4xl md:text-5xl mb-4">{agendamento.titulo}</h2>
          <p className="text-ink/75 mb-8">{agendamento.subtitulo}</p>

          <div className="flex flex-col items-start gap-3">
            <a
              href={linkWhatsapp(agendamento.whatsapp.presencial.mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-brand bg-brand text-card px-5 py-3 text-sm font-medium hover:bg-brand-dark hover:border-brand-dark transition-colors"
            >
              {agendamento.whatsapp.presencial.label} ↗
            </a>
            <a
              href={linkWhatsapp(agendamento.whatsapp.online.mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-brand text-brand px-5 py-3 text-sm font-medium hover:bg-brand hover:text-card transition-colors"
            >
              {agendamento.whatsapp.online.label} ↗
            </a>
          </div>

          {/* Valor social: só on-line e com vagas limitadas — discreto. */}
          <p className="mt-6 border-t border-ink/10 pt-5 text-sm text-ink/70">
            {agendamento.whatsapp.valorSocial.nota}{" "}
            <a
              href={linkWhatsapp(agendamento.whatsapp.valorSocial.mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
            >
              <span className="whitespace-nowrap">{agendamento.whatsapp.valorSocial.label} ↗</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
