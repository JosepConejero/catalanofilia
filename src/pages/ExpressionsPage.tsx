import PaginaTarjetas, { CampoConfig } from '../components/PaginaTarjetas';
import { expressions } from '../data/expressions';

const CAMPOS: CampoConfig[] = [
  { etiqueta: 'Català' },
  { etiqueta: 'Castellà', visibleInicial: true },
  { etiqueta: 'Exemples en català' },
  { etiqueta: 'Exemples en castellà' },
  { etiqueta: 'Notes' },
];

export default function ExpressionsPage() {
  return <PaginaTarjetas datos={expressions} campos={CAMPOS} mensajeVacio="No hi ha expressions." />;
}

/* import { useState } from 'react';
import { expressions } from '../data/expressions';
import Campo from '../components/Campo';
import BarraNavegacion from '../components/BarraNavegacion';
import { useNavegadorLista } from '../hooks/useNavegadorLista';
import { useAtajosNumericos } from '../hooks/useAtajosNumericos';

type Clave = 'catala' | 'castella' | 'fraseCat' | 'fraseCast' | 'notes';

// Orden de los cuadros en pantalla: la tecla 1 es el primero, la 2 el segundo, etc.
const CLAVES: Clave[] = ['catala', 'castella', 'fraseCat', 'fraseCast', 'notes'];

export default function ExpressionsPage() {
  const nav = useNavegadorLista(expressions);
  // true = texto oculto
  const [ocultos, setOcultos] = useState<Record<Clave, boolean>>({
    catala: true,
    castella: false,
    fraseCat: true,
    fraseCast: true,
    notes: true,
  });

  const toggle = (c: Clave) => setOcultos((o) => ({ ...o, [c]: !o[c] }));

  useAtajosNumericos(CLAVES.length, (i) => toggle(CLAVES[i]));

  if (!nav.actual) return <div>No hi ha expressions.</div>;

  const [catala, castella, fraseCat, fraseCast, notes] = nav.actual;

  const campos: { clave: Clave; etiqueta: string; texto: string }[] = [
    { clave: 'catala', etiqueta: 'Català', texto: catala },
    { clave: 'castella', etiqueta: 'Castellà', texto: castella },
    { clave: 'fraseCat', etiqueta: 'Exemples en català', texto: fraseCat },
    { clave: 'fraseCast', etiqueta: 'Exemples en castellà', texto: fraseCast },
    { clave: 'notes', etiqueta: 'Notes', texto: notes },
  ];

  return (
    <div className="traduccio">
      <BarraNavegacion nav={nav} />

      {campos.map((c) => (
        <Campo
          key={c.clave}
          etiqueta={c.etiqueta}
          texto={c.texto}
          oculto={ocultos[c.clave]}
          onToggle={() => toggle(c.clave)}
        />
      ))}
    </div>
  );
} */