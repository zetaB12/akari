// Animación al agregar: un trompo sale del botón, vuela en arco hasta "Mi pedido"
// y al llegar el botón rebota y suelta chispas. Solo se ve si el usuario no pidió
// reducir el movimiento.

const COLORES = ["#fbcb21", "#a80f1f", "#e9430b", "#fff1d5"];

const trompoSvg = `
<svg viewBox="0 0 48 48" aria-hidden="true" width="100%" height="100%">
  <circle cx="24" cy="24" r="22" fill="#a80f1f" stroke="#fff1d5" stroke-width="3"/>
  <g transform="rotate(14 24 24)">
    <path d="M25 7v36" stroke="#e8350b" stroke-width="2.600" stroke-linecap="round"/>
    <path d="M15 17q0-5 6-5h6q6 0 6 5l-3.500 17q-1 5-5.500 5t-5.500-5Z" fill="#fdcc65" stroke="#5f0602" stroke-width="1"/>
    <path d="M18 18h9M21 23h9M18.500 28h8.500M21 33h6" stroke="#5f0602" stroke-width="2" stroke-linecap="round"/>
  </g>
</svg>`;

/** El botón "Mi pedido" que se ve ahora (en PC, el de la cabecera; en celular, la barra). */
function destinoVisible(): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>("[data-destino-pedido]")) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight) return el;
  }
  return null;
}

function chispas(x: number, y: number) {
  const n = 12;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    const t = 5 + Math.random() * 5;
    Object.assign(p.style, {
      position: "fixed",
      left: `${x - t / 2}px`,
      top: `${y - t / 2}px`,
      width: `${t}px`,
      height: `${t}px`,
      borderRadius: i % 3 ? "999px" : "2px",
      background: COLORES[i % COLORES.length],
      pointerEvents: "none",
      zIndex: "80",
    });
    document.body.append(p);
    const ang = (i / n) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 34 + Math.random() * 30;
    p.animate(
      [
        { transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 },
        { transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist}px) scale(0.2) rotate(180deg)`, opacity: 0 },
      ],
      { duration: 520 + Math.random() * 200, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    ).onfinish = () => p.remove();
  }
}

/** Lanza la animación desde el rectángulo del botón que se tocó. */
export function volarAlPedido(origen: DOMRect | undefined) {
  if (!origen || typeof document === "undefined") return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const destino = destinoVisible();
  if (!destino) return;

  const d = destino.getBoundingClientRect();
  const tam = 44;
  const x0 = origen.left + origen.width / 2 - tam / 2;
  const y0 = origen.top + origen.height / 2 - tam / 2;
  const x1 = d.left + d.width / 2 - tam / 2;
  const y1 = d.top + d.height / 2 - tam / 2;
  // El arco sube antes de caer: sale hacia arriba, sea cual sea el destino.
  const alto = Math.min(y0, y1) - 90;

  const ficha = document.createElement("div");
  ficha.innerHTML = trompoSvg;
  Object.assign(ficha.style, {
    position: "fixed",
    left: "0",
    top: "0",
    width: `${tam}px`,
    height: `${tam}px`,
    zIndex: "80",
    pointerEvents: "none",
    filter: "drop-shadow(0 6px 6px rgb(0 0 0 / 0.35))",
  });
  document.body.append(ficha);

  const dur = 760;
  const vuelo = ficha.animate(
    [
      { transform: `translate(${x0}px,${y0}px) scale(0.4) rotate(-20deg)`, opacity: 0, offset: 0 },
      { transform: `translate(${x0}px,${y0}px) scale(1.25) rotate(0deg)`, opacity: 1, offset: 0.12, easing: "ease-out" },
      { transform: `translate(${(x0 + x1) / 2}px,${alto}px) scale(1.1) rotate(200deg)`, offset: 0.5, easing: "ease-in" },
      { transform: `translate(${x1}px,${y1}px) scale(0.45) rotate(420deg)`, opacity: 1, offset: 0.97 },
      { transform: `translate(${x1}px,${y1}px) scale(0.2) rotate(440deg)`, opacity: 0, offset: 1 },
    ],
    { duration: dur, easing: "linear" },
  );
  vuelo.onfinish = () => {
    ficha.remove();
    chispas(d.left + d.width / 2, d.top + d.height / 2);
    destino.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.16) rotate(-3deg)", offset: 0.3 },
        { transform: "scale(0.96) rotate(2deg)", offset: 0.6 },
        { transform: "scale(1)" },
      ],
      { duration: 480, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
    );
  };
}
