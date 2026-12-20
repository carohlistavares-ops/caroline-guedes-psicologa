"use client";

import { useEffect, useRef, useState } from "react";
import { agendamento } from "@/lib/content";
import IconeWhatsapp from "./IconeWhatsapp";

/**
 * Botão que abre o WhatsApp em outra aba. Ao clicar, o texto troca por
 * "Abrindo o WhatsApp…" por alguns segundos: a pessoa sabe que o clique
 * valeu (no celular o aplicativo pode demorar) e não clica duas vezes.
 * O botão não muda de tamanho (os dois textos ocupam a mesma célula).
 */
type Props = {
  href: string;
  rotulo: string;
  className: string;
};

export default function BotaoWhatsapp({ href, rotulo, className }: Props) {
  const [abrindo, setAbrindo] = useState(false);
  const temporizador = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(temporizador.current), []);

  function aoClicar() {
    setAbrindo(true);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setAbrindo(false), 2600);
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={aoClicar}
      className={`toque ${className}`}
    >
      <IconeWhatsapp className="h-4 w-4 icone-zap" />
      <span className="grid" aria-hidden={abrindo || undefined}>
        <span
          className={`col-start-1 row-start-1 transition-opacity duration-200 ${abrindo ? "opacity-0" : "opacity-100"}`}
        >
          {rotulo}
        </span>
        <span
          aria-hidden="true"
          className={`col-start-1 row-start-1 transition-opacity duration-200 ${abrindo ? "opacity-100" : "opacity-0"}`}
        >
          {agendamento.abrindo}
        </span>
      </span>
      <span className="sr-only" role="status">
        {abrindo ? agendamento.abrindo : ""}
      </span>
    </a>
  );
}
