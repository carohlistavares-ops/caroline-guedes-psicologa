import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { agendamento } from "@/lib/content";
import { linkWhatsapp } from "@/lib/whatsapp";
import BotaoWhatsapp from "./BotaoWhatsapp";
import VideoRolagem from "./VideoRolagem";

// Foto real do consultório. No desktop é um banner de ponta a ponta com o
// cartão encostado à esquerda, sobre a parede livre (a foto foi cortada sem a
// parede vazia da direita, para as poltronas ficarem à direita). No celular a
// foto vem acima do cartão, para não sumir atrás dele. Se a imagem não existir
// em /public, a seção usa só o tom escuro da marca (verificado no build).
const temImagem = existsSync(join(process.cwd(), "public", agendamento.banner));
const temImagemCelular = existsSync(join(process.cwd(), "public", agendamento.bannerCelular));

const temVideo =
  existsSync(join(process.cwd(), "public", agendamento.video)) &&
  existsSync(join(process.cwd(), "public", agendamento.videoCapa)) &&
  existsSync(join(process.cwd(), "public", agendamento.videoDesktop)) &&
  existsSync(join(process.cwd(), "public", agendamento.videoDesktopCapa));

export default function Agendamento() {
  return (
    <section
      id="agendar"
      className={`relative bg-paper md:bg-brand-dark ${temVideo ? "md:h-[170vh]" : "overflow-clip"}`}
    >
      {/* Desktop com vídeo: a seção fica fixa na tela (sticky) e o vídeo, que
          preenche o fundo todo, só anda quando ela está centralizada. */}
      <div className={temVideo ? "relative md:sticky md:top-[72px] md:h-[calc(100vh-72px)] md:overflow-clip" : ""}>
        {temVideo && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-28 bg-gradient-to-b from-paper to-transparent md:block" aria-hidden="true" />
        )}
        {temVideo && (
          <div className="relative aspect-[18/25] overflow-clip md:hidden">
            <VideoRolagem inicio="centro" src={agendamento.video} capa={agendamento.videoCapa} alt={agendamento.bannerAlt} sizes="100vw" />
          </div>
        )}
        {temVideo && (
          <div className="absolute inset-0 hidden md:block">
            <VideoRolagem
              fixo
              src={agendamento.videoDesktop}
              capa={agendamento.videoDesktopCapa}
              alt={agendamento.bannerAlt}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-brand-dark/25" aria-hidden="true" />
          </div>
        )}

        {!temVideo && temImagemCelular && (
          <div className="relative aspect-[18/25] overflow-clip md:hidden">
            <Image
              src={agendamento.bannerCelular}
              alt={agendamento.bannerAlt}
              fill
              sizes="100vw"
              className="deriva object-cover"
            />
          </div>
        )}

        {!temVideo && temImagem && (
          <div className={`relative h-64 sm:h-80 md:absolute md:inset-0 md:block md:h-auto ${temImagemCelular ? "hidden" : ""}`}>
            <Image
              src={agendamento.banner}
              alt={agendamento.bannerAlt}
              fill
              sizes="100vw"
              className="deriva object-cover object-[60%_70%] lg:object-[50%_60%] 2xl:object-[50%_70%]"
            />
          </div>
        )}

        <div className={`relative flex items-center px-5 pb-12 md:px-12 md:py-12 xl:px-16 ${temVideo ? "-mt-20 md:mt-0 md:h-full" : `md:min-h-[560px] 2xl:min-h-[800px] ${temImagemCelular ? "-mt-20 md:mt-0" : "pt-10"}`}`}>
          <div className={`cartao-agendar w-full max-w-md lg:max-w-md md:rounded-lg md:bg-paper/95 md:p-10 md:shadow-sm md:backdrop-blur-sm ${temImagemCelular || temVideo ? "rounded-lg bg-paper/95 p-6 shadow-md backdrop-blur-sm" : ""}`}>
            <h2 className={`text-4xl mb-4 ${temVideo ? "md:text-[2.6rem]" : "md:text-5xl"}`}>{agendamento.titulo}</h2>
            <p className="text-ink/75 mb-8">{agendamento.subtitulo}</p>

            <div className="flex flex-col items-stretch gap-3 sm:items-start">
              <BotaoWhatsapp
                href={linkWhatsapp(agendamento.whatsapp.presencial.mensagem)}
                rotulo={agendamento.whatsapp.presencial.label}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-brand bg-brand text-card px-5 py-3 text-sm font-medium hover:bg-brand-dark hover:border-brand-dark"
              />
              <BotaoWhatsapp
                href={linkWhatsapp(agendamento.whatsapp.online.mensagem)}
                rotulo={agendamento.whatsapp.online.label}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-brand text-brand px-5 py-3 text-sm font-medium hover:bg-brand hover:text-card"
              />
            </div>

            <p className="mt-6 border-t border-ink/10 pt-5 text-sm text-ink/70">{agendamento.reforco}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
