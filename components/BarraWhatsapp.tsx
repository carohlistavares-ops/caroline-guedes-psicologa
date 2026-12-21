"use client";

import { useEffect, useState } from "react";
import { barraFixa } from "@/lib/content";
import { linkWhatsapp } from "@/lib/whatsapp";
import BotaoWhatsapp from "./BotaoWhatsapp";

/**
 * Barra de WhatsApp fixa no rodapé do celular. Some enquanto a capa, o
 * Agendamento ou o fecho estão na tela (eles já têm seus próprios botões).
 */
export default function BarraWhatsapp() {
  const [escondida, setEscondida] = useState(true);

  useEffect(() => {
    const alvos = ["top", "agendar", "fecho"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visiveis = new Set<Element>();
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) visiveis.add(e.target);
        else visiveis.delete(e.target);
      }
      setEscondida(visiveis.size > 0);
    });
    alvos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-paper/95 p-3 backdrop-blur-sm transition-transform duration-300 md:hidden ${
        escondida ? "translate-y-full" : "translate-y-0"
      }`}
      aria-hidden={escondida}
    >
      <BotaoWhatsapp
        href={linkWhatsapp(barraFixa.mensagem)}
        rotulo={barraFixa.label}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-brand px-5 py-3 text-sm font-medium text-card hover:bg-brand-dark"
      />
    </div>
  );
}
