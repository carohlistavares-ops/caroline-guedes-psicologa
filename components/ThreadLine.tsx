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
      className="absolute left-[18px] top-0 bottom-0 w-0.5 overflow-clip"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-ouro/20" />
      <div className="linha-trajetoria relative h-full w-full bg-ouro" />
    </div>
  );
}
