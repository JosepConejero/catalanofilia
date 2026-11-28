import { useMemo, useState } from 'react';
import Campo from './Campo';
import BarraNavegacion from './BarraNavegacion';
import FiltroClasificacion from './FiltroClasificacion';
import { CampoConfig, Filtro } from '../types';
import { useNavegadorLista } from '../hooks/useNavegadorLista';
import { useAtajosNumericos } from '../hooks/useAtajosNumericos';

interface PaginaTarjetasProps {
  datos: string[][];
  campos: CampoConfig[];
  columnaClasificacion: number | null;
  mensajeVacio: string;
}

const FILTRO_TODAS: Filtro = { tipo: 'todas' };

const igualesFiltros = (a: Filtro, b: Filtro) =>
  a.tipo === b.tipo && (a.tipo !== 'valor' || (b.tipo === 'valor' && a.valor === b.valor));

export default function PaginaTarjetas({
  datos,
  campos,
  columnaClasificacion,
  mensajeVacio,
}: PaginaTarjetasProps) {
  const col = columnaClasificacion ?? -1;
  const [filtro, setFiltro] = useState<Filtro>(FILTRO_TODAS);

  // Valores distintos de Classificació y si hay celdas vacías
  const { valores, hayVacias } = useMemo(() => {
    if (col < 0) return { valores: [] as string[], hayVacias: false };
    const conjunto = new Set<string>();
    let vacias = false;
    for (const fila of datos) {
      const v = (fila[col] ?? '').trim();
      if (v === '') vacias = true;
      else conjunto.add(v);
    }
    const ordenados = Array.from(conjunto).sort((a, b) =>
      a.localeCompare(b, 'ca', { numeric: true })
    );
    return { valores: ordenados, hayVacias: vacias };
  }, [datos, col]);

  // Los botones solo aparecen si hay al menos dos "contenidos" distintos (la celda vacía cuenta como uno)
  const hayFiltros = col >= 0 && valores.length + (hayVacias ? 1 : 0) >= 2;

  const datosFiltrados =
    !hayFiltros || filtro.tipo === 'todas'
      ? datos
      : datos.filter((fila) => {
          const v = (fila[col] ?? '').trim();
          return filtro.tipo === 'vacias' ? v === '' : v === filtro.valor;
        });

  const nav = useNavegadorLista(datosFiltrados);

  // ocultos[i] = true significa que el texto del cuadro i está oculto
  const [ocultos, setOcultos] = useState<boolean[]>(() =>
    campos.map((c) => !c.visibleInicial)
  );

  const toggle = (indice: number) =>
    setOcultos((o) => o.map((valor, i) => (i === indice ? !valor : valor)));

  useAtajosNumericos(campos.length, toggle);

  const cambiarFiltro = (nuevo: Filtro) => {
    if (igualesFiltros(nuevo, filtro)) return;
    setFiltro(nuevo);
    nav.reiniciar();
  };

  if (!nav.actual) return <div>{mensajeVacio}</div>;

  const fila = nav.actual;

  return (
    <div className="traduccio">
      <BarraNavegacion nav={nav} />

      {hayFiltros && (
        <FiltroClasificacion
          valores={valores}
          hayVacias={hayVacias}
          filtro={filtro}
          onCambiar={cambiarFiltro}
        />
      )}

      {campos.map((c, i) => (
        <Campo
          key={i}
          etiqueta={c.etiqueta}
          texto={fila[i] ?? ''}
          oculto={ocultos[i]}
          onToggle={() => toggle(i)}
        />
      ))}
    </div>
  );
}