import { useState } from 'react';
import Campo from './Campo';
import BarraNavegacion from './BarraNavegacion';
import { useNavegadorLista } from '../hooks/useNavegadorLista';
import { useAtajosNumericos } from '../hooks/useAtajosNumericos';

export interface CampoConfig {
  etiqueta: string;
  // Si el texto se ve al entrar en la página (por defecto, oculto)
  visibleInicial?: boolean;
}

interface PaginaTarjetasProps {
  datos: string[][];
  campos: CampoConfig[];
  mensajeVacio: string;
}

export default function PaginaTarjetas({ datos, campos, mensajeVacio }: PaginaTarjetasProps) {
  const nav = useNavegadorLista(datos);
  // ocultos[i] = true significa que el texto del cuadro i está oculto
  const [ocultos, setOcultos] = useState<boolean[]>(() =>
    campos.map((c) => !c.visibleInicial)
  );

  const toggle = (indice: number) =>
    setOcultos((o) => o.map((valor, i) => (i === indice ? !valor : valor)));

  useAtajosNumericos(campos.length, toggle);

  if (!nav.actual) return <div>{mensajeVacio}</div>;

  const fila = nav.actual;

  return (
    <div className="traduccio">
      <BarraNavegacion nav={nav} />

      {campos.map((c, i) => (
        <Campo
          key={c.etiqueta}
          etiqueta={c.etiqueta}
          texto={fila[i] ?? ''}
          oculto={ocultos[i]}
          onToggle={() => toggle(i)}
        />
      ))}
    </div>
  );
}