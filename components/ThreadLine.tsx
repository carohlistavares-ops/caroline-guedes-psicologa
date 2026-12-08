/**
 * Elemento de assinatura da Trajetória: uma linha vertical que se "desenha"
 * conforme a pessoa rola a página, ligando os marcos da linha do tempo.
 *
 * Feito só com CSS (animação ligada à rolagem, `.linha-trajetoria` em
 * globals.css), sem JavaScript. Em navegadores sem suporte, a linha aparece
 * inteira, parada.
 */
export default function ThreadLine() {
  return (
    <div
      className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 overflow-hidden"
      aria-hidden="true"
    >
      <div className="linha-trajetoria h-full w-full bg-ouro/60" />
    </div>
  );
}
