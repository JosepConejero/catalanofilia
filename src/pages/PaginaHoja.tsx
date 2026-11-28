import { useParams } from 'react-router-dom';
import PaginaTarjetas from '../components/PaginaTarjetas';
import { useHojaStore } from '../store/useHojaStore';

export default function PaginaHoja() {
  const { slug } = useParams();
  const pestanya = useHojaStore((s) => s.pestanyes.find((p) => p.slug === slug));

  if (!pestanya) return <div>Pàgina no trobada.</div>;

  return (
    <PaginaTarjetas
      key={pestanya.slug}
      datos={pestanya.filas}
      campos={pestanya.campos}
      columnaClasificacion={pestanya.columnaClasificacion}
      mensajeVacio="No hi ha dades en aquesta pestanya."
    />
  );
}