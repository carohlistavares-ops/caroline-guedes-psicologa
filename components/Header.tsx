import Image from "next/image";
import { navegacao, site } from "@/lib/content";
import MenuMobile from "./MenuMobile";

export default function Header() {
  return (
    <header className="topo sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
      <div className="container-content flex items-center justify-between gap-3 py-3">
        <a href="#top" className="flex items-center gap-3 font-display font-medium text-xl text-ink">
          <Image src={site.marca.emblema} alt="" width={44} height={44} priority className="h-11 w-11" />
          <span>
            {site.nome}
            <span className="hidden sm:inline text-brand font-body text-sm ml-2">
              · {site.titulo}
            </span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm text-ink/80">
          {navegacao.links.map((l) => (
            <a key={l.href} href={l.href} className="fio hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#agendar"
            className="toque inline-flex min-h-[44px] items-center whitespace-nowrap rounded-sm bg-brand text-card px-4 text-sm font-medium hover:bg-brand-dark"
          >
            <span className="sm:hidden">{navegacao.ctaCurto}</span>
            <span className="hidden sm:inline">{navegacao.cta}</span>
          </a>
          <MenuMobile />
        </div>
      </div>
      <div className="topo-fio absolute inset-x-0 -bottom-px h-0.5 bg-ouro" aria-hidden="true" />
    </header>
  );
}
