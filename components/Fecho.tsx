import Image from "next/image";
import { fecho } from "@/lib/content";
import { linkWhatsapp } from "@/lib/whatsapp";
import BotaoWhatsapp from "./BotaoWhatsapp";

// Fecho da página: foto do Açude Velho (escolhida por Caroline) como fundo
// e dá um próximo passo a quem leu até aqui.
export default function Fecho() {
  return (
    <section id="fecho" className="grao relative overflow-clip bg-brand-dark text-paper">
      <Image src={fecho.imagem} alt={fecho.alt} fill sizes="100vw" className="object-cover object-[78%_60%] md:object-[50%_78%]" />
      <div className="absolute inset-0 bg-brand-dark/55" aria-hidden="true" />
      <div className="container-content relative py-20 text-center md:py-28">
        <h2 className="mx-auto max-w-2xl text-4xl text-paper md:text-5xl">{fecho.titulo}</h2>
        <p className="mx-auto mt-4 max-w-lg text-paper/85">{fecho.texto}</p>
        <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <BotaoWhatsapp
            href={linkWhatsapp(fecho.presencial.mensagem)}
            rotulo={fecho.presencial.label}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-brand bg-brand px-5 py-3 text-sm font-medium text-card hover:bg-paper hover:text-brand-dark hover:border-paper"
          />
          <BotaoWhatsapp
            href={linkWhatsapp(fecho.online.mensagem)}
            rotulo={fecho.online.label}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-ouro bg-brand-dark/60 px-5 py-3 text-sm font-medium text-ouro backdrop-blur-sm hover:bg-ouro hover:text-brand-dark"
          />
        </div>
      </div>
    </section>
  );
}
