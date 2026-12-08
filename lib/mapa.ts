import { site } from "./content";

const busca = encodeURIComponent(site.endereco.buscaMapa);

// Mapa incorporado (sem chave de API) e rota até o consultório.
export const mapaEmbed = `https://www.google.com/maps?q=${busca}&output=embed`;
export const mapaComoChegar = `https://www.google.com/maps/dir/?api=1&destination=${busca}`;

// Endereço em uma linha: rua, bairro, cidade, UF e CEP.
export const enderecoLinha = (() => {
  const e = site.endereco;
  return `${e.rua} – ${e.bairro}, ${e.cidade} – ${e.uf}, ${e.cep}`;
})();
