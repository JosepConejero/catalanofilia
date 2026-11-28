import { useRef } from 'react';
import { Filtro } from '../types';

interface Props {
  valores: string[];
  hayVacias: boolean;
  filtro: Filtro;
  onCambiar: (f: Filtro) => void;
}

export default function FiltroClasificacion({ valores, hayVacias, filtro, onCambiar }: Props) {
  const contenedor = useRef<HTMLDivElement>(null);
  const arrastre = useRef({ activo: false, inicioX: 0, scrollInicial: 0, movido: false });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Solo arrastre con el ratón; con el dedo ya funciona el desplazamiento nativo
    if (e.pointerType !== 'mouse' || e.button !== 0 || !contenedor.current) return;
    arrastre.current = {
      activo: true,
      inicioX: e.clientX,
      scrollInicial: contenedor.current.scrollLeft,
      movido: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const a = arrastre.current;
    if (!a.activo || !contenedor.current) return;
    const dx = e.clientX - a.inicioX;
    if (Math.abs(dx) > 5) a.movido = true;
    contenedor.current.scrollLeft = a.scrollInicial - dx;
  };

  const terminarArrastre = () => {
    arrastre.current.activo = false;
  };

  // Si se ha arrastrado, el clic que sigue al soltar no debe pulsar ningún botón
  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (arrastre.current.movido) {
      e.preventDefault();
      e.stopPropagation();
      arrastre.current.movido = false;
    }
  };

  const claseBoton = (activo: boolean) => (activo ? 'filtro-btn activo' : 'filtro-btn');

  return (
    <div
      ref={contenedor}
      className="filtro-fila"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={terminarArrastre}
      onPointerLeave={terminarArrastre}
      onPointerCancel={terminarArrastre}
      onClickCapture={onClickCapture}
    >
      {valores.map((v) => (
        <button
          key={v}
          className={claseBoton(filtro.tipo === 'valor' && filtro.valor === v)}
          aria-pressed={filtro.tipo === 'valor' && filtro.valor === v}
          onClick={() => onCambiar({ tipo: 'valor', valor: v })}
        >
          {v}
        </button>
      ))}
      <button
        className={claseBoton(filtro.tipo === 'todas')}
        aria-pressed={filtro.tipo === 'todas'}
        onClick={() => onCambiar({ tipo: 'todas' })}
      >
        T
      </button>
      {hayVacias && (
        <button
          className={claseBoton(filtro.tipo === 'vacias')}
          aria-pressed={filtro.tipo === 'vacias'}
          onClick={() => onCambiar({ tipo: 'vacias' })}
        >
          V
        </button>
      )}
    </div>
  );
}