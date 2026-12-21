import Image from "next/image";
import { rodape, site } from "@/lib/content";
import { enderecoLinha } from "@/lib/mapa";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 pt-10 pb-24 md:pb-10">
      <div className="container-content flex flex-col gap-4 text-sm text-ink/70">
        <Image
          src={site.marca.logo}
          alt={site.marca.alt}
          width={676}
          height={771}
          className="revela mx-auto mb-4 h-auto w-28"
        />
        <div className="flex flex-col sm:flex-row justify-between gap-2">
          <p>
            © {new Date().getFullYear()} {site.nome} · {site.titulo} · {site.crp}
          </p>
          <p>{rodape.frase}</p>
        </div>
        <address className="not-italic">
          {site.endereco.local} · {site.endereco.sala} · {enderecoLinha} · {site.telefoneExibicao}
        </address>
        <p className="border-t border-ink/10 pt-4 text-center">
          {site.desenvolvidoPor.texto}{" "}
          <a
            href={site.desenvolvidoPor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink/75 hover:text-brand transition-colors"
          >
            {site.desenvolvidoPor.autor}
          </a>
        </p>
      </div>
    </footer>
  );
}
