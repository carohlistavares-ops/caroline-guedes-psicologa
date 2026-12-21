"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Vídeo mudo que avança e volta conforme a pessoa rola a página (sem player,
 * sem som). A capa fica por baixo: é o que aparece enquanto o vídeo carrega,
 * em navegadores que não deixam controlar o vídeo e para quem prefere
 * movimento reduzido (nesse caso o vídeo nem é carregado).
 *
 * O vídeo precisa ter keyframes frequentes (ffmpeg `-g 2`) para o avanço
 * ficar fluido; o arquivo em public/midias/agendamento já foi gerado assim.
 */
type Props = {
  src: string;
  capa: string;
  alt: string;
  sizes: string;
  /** Seção "fixa" (sticky): o vídeo anda enquanto ela fica parada na tela. */
  fixo?: boolean;
  /** Faixa vertical (%) do quadro mostrada ao longo do vídeo, quando ele é cortado (cover). */
  pan?: [number, number];
};

export default function VideoRolagem({ src, capa, alt, sizes, fixo = false, pan }: Props) {
  const panDe = pan?.[0];
  const panAte = pan?.[1];
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (panDe !== undefined) video.parentElement?.style.setProperty("--py", `${panDe}%`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let alvo = 0; // posição desejada (0 a 1), pela rolagem
    let atual = 0; // posição mostrada, suavizada
    let quadro = 0;
    let visivel = false;
    let carregou = false;

    const secao = video.closest("section");

    const progresso = () => {
      if (fixo && secao) {
        // 0 quando a seção encosta no topo (tela "centralizada"), 1 quando termina o trecho fixo.
        const s = secao.getBoundingClientRect();
        const trecho = s.height - window.innerHeight;
        return trecho > 0 ? Math.min(1, Math.max(0, -s.top / trecho)) : 0;
      }
      const caixa = video.getBoundingClientRect();
      const altura = window.innerHeight;
      // 0 quando o topo do vídeo entra pela base da tela, 1 quando o fundo sai pelo topo.
      const p = (altura - caixa.top) / (altura + caixa.height);
      return Math.min(1, Math.max(0, p));
    };

    const desenhar = () => {
      quadro = 0;
      if (!video.duration) return;
      atual += (alvo - atual) * 0.18;
      if (Math.abs(alvo - atual) < 0.0005) atual = alvo;
      // Evita voltar ao quadro 0 exato: mantém a capa idêntica ao 1º quadro.
      video.currentTime = atual * (video.duration - 0.05);
      video.style.opacity = "1";
      if (panDe !== undefined && panAte !== undefined && video.parentElement) {
        video.parentElement.style.setProperty("--py", `${panDe + (panAte - panDe) * atual}%`);
      }
      if (atual !== alvo && visivel) quadro = requestAnimationFrame(desenhar);
    };

    const aoRolar = () => {
      if (!visivel) return;
      alvo = progresso();
      if (!quadro) quadro = requestAnimationFrame(desenhar);
    };

    const observador = new IntersectionObserver(
      ([entrada]) => {
        visivel = entrada.isIntersecting;
        // Só baixa o vídeo quando ele chega perto da tela (a cópia escondida não baixa).
        if (visivel && !carregou) {
          carregou = true;
          video.preload = "auto";
          video.load();
        }
        if (visivel) aoRolar();
      },
      { rootMargin: "100px" }
    );
    observador.observe(video);

    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);

    return () => {
      observador.disconnect();
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      if (quadro) cancelAnimationFrame(quadro);
    };
  }, [fixo, panDe, panAte]);

  return (
    <>
      <Image
        src={capa}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: "50% var(--py, 50%)" }}
      />
      <video
        ref={ref}
        src={src}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        style={{ opacity: 0, objectPosition: "50% var(--py, 50%)" }}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
      />
    </>
  );
}
