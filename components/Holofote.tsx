"use client";

import { useEffect } from "react";

/**
 * Luz dourada que acompanha o mouse sobre os cartões `.holofote` (só onde há
 * mouse; no celular não faz nada). Só grava duas variáveis CSS, sem re-render.
 */
export default function Holofote() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const aoMover = (e: PointerEvent) => {
      const alvo = (e.target as Element | null)?.closest<HTMLElement>(".holofote");
      if (!alvo) return;
      const caixa = alvo.getBoundingClientRect();
      alvo.style.setProperty("--x", `${e.clientX - caixa.left}px`);
      alvo.style.setProperty("--y", `${e.clientY - caixa.top}px`);
    };
    document.addEventListener("pointermove", aoMover, { passive: true });
    return () => document.removeEventListener("pointermove", aoMover);
  }, []);
  return null;
}
