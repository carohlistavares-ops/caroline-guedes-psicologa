import { hero, redesSociais, seo, site } from "@/lib/content";
import { mapaComoChegar } from "@/lib/mapa";

/**
 * Dados estruturados (JSON-LD, schema.org) para o Google entender quem é a
 * profissional e qual serviço o site oferece. Sem preço (Código de Ética).
 */
export default function DadosEstruturados() {
  const pessoaId = `${site.url}/#caroline`;

  const dados = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": pessoaId,
        name: site.nome,
        jobTitle: site.titulo,
        url: site.url,
        image: `${site.url}${site.foto}`,
        email: site.email,
        telephone: site.telefone,
        knowsAbout: seo.temas,
        sameAs: redesSociais.links
          .filter((r) => r.url.startsWith("https://www.instagram.com"))
          .map((r) => r.url),
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Registro profissional",
          name: site.crp,
          recognizedBy: { "@type": "Organization", name: site.conselho }
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#atendimento`,
        name: `${site.nome} — ${site.titulo}`,
        description: seo.descricao,
        url: site.url,
        image: `${site.url}${site.foto}`,
        email: site.email,
        telephone: site.telefone,
        logo: `${site.url}${site.marca.logoDourado}`,
        founder: { "@id": pessoaId },
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.endereco.rua}, ${site.endereco.local}, ${site.endereco.sala}`,
          addressLocality: site.endereco.cidade,
          addressRegion: site.endereco.uf,
          postalCode: site.endereco.cep,
          addressCountry: "BR"
        },
        hasMap: mapaComoChegar,
        areaServed: [
          { "@type": "City", name: `${site.endereco.cidade} - ${site.endereco.uf}` },
          { "@type": "Country", name: "Brasil" }
        ],
        availableLanguage: "pt-BR",
        serviceType: seo.servicos
      },
      // Só o vídeo que aparece na página (o do curso fica na página do curso).
      ...[hero.video].map((v) => ({
        "@type": "VideoObject",
        name: v.titulo,
        description: v.descricao,
        thumbnailUrl: `${site.url}${v.capa}`,
        contentUrl: `${site.url}${v.src}`,
        uploadDate: site.videosPublicadosEm,
        duration: v.duracao,
        inLanguage: "pt-BR",
        creator: { "@id": pessoaId }
      })),
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        url: site.url,
        name: site.nome,
        inLanguage: "pt-BR"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      // JSON gerado só a partir de lib/content.ts; "<" escapado por segurança.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }}
    />
  );
}
