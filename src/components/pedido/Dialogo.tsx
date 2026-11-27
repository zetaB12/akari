import { useEffect, useRef, type ReactNode } from "react";

interface Props {
  abierto: boolean;
  alCerrar: () => void;
  titulo: string;
  className: string;
  /** Si es falso, tocar el fondo no descarta lo escrito. */
  cerrarAlFondo?: boolean;
  children: ReactNode;
}

/**
 * <dialog> modal nativo: el resto de la página queda inerte, Esc cierra
 * y el foco vuelve al botón que lo abrió.
 */
export default function Dialogo({ abierto, alCerrar, titulo, className, cerrarAlFondo = true, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current!;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      aria-label={titulo}
      className={`dialogo sobre-claro ${className}`}
      onClose={() => abierto && alCerrar()}
      onClick={(e) => cerrarAlFondo && e.target === e.currentTarget && alCerrar()}
    >
      {abierto && children}
    </dialog>
  );
}
