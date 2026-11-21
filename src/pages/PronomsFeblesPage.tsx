import PaginaTarjetas, { CampoConfig } from '../components/PaginaTarjetas';
import { pronomsFebles } from '../data/pronomsFebles';

const CAMPOS: CampoConfig[] = [
  { etiqueta: 'Frases amb complements', visibleInicial: true },
  { etiqueta: 'Frases amb pronoms' },
  { etiqueta: 'Pronoms' },
  { etiqueta: 'Davant verb' },
  { etiqueta: 'Darrere verb' },
  { etiqueta: 'Castellà' },
  { etiqueta: 'Notes' },
];

export default function PronomsFeblesPage() {
  return <PaginaTarjetas datos={pronomsFebles} campos={CAMPOS} mensajeVacio="No hi ha pronoms febles." />;
}

/* import { useState } from 'react';
import { pronomsFebles } from '../data/pronomsFebles';
import Campo from '../components/Campo';
import BarraNavegacion from '../components/BarraNavegacion';
import { useNavegadorLista } from '../hooks/useNavegadorLista';
import { useAtajosNumericos } from '../hooks/useAtajosNumericos';

type Clave =
  | 'fraseComplements'
  | 'frasePronoms'
  | 'pronoms'
  | 'davantVerb'
  | 'darrereVerb'
  | 'castella'
  | 'notes';

// Orden de los cuadros en pantalla: la tecla 1 es el primero, la 2 el segundo, etc.
const CLAVES: Clave[] = [
  'fraseComplements',
  'frasePronoms',
  'pronoms',
  'davantVerb',
  'darrereVerb',
  'castella',
  'notes',
];

export default function PronomsFeblesPage() {
  const nav = useNavegadorLista(pronomsFebles);
  // true = texto oculto
  const [ocultos, setOcultos] = useState<Record<Clave, boolean>>({
    fraseComplements: false,
    frasePronoms: true,
    pronoms: true,
    davantVerb: true,
    darrereVerb: true,
    castella: true,
    notes: true,
  });

  const toggle = (c: Clave) => setOcultos((o) => ({ ...o, [c]: !o[c] }));

  useAtajosNumericos(CLAVES.length, (i) => toggle(CLAVES[i]));

  if (!nav.actual) return <div>No hi ha pronoms febles.</div>;

  const [fraseComplements, frasePronoms, pronoms, davantVerb, darrereVerb, castella, notes] =
    nav.actual;

  const campos: { clave: Clave; etiqueta: string; texto: string }[] = [
    { clave: 'fraseComplements', etiqueta: 'Frases amb complements', texto: fraseComplements },
    { clave: 'frasePronoms', etiqueta: 'Frases amb pronoms', texto: frasePronoms },
    { clave: 'pronoms', etiqueta: 'Pronoms', texto: pronoms },
    { clave: 'davantVerb', etiqueta: 'Davant verb', texto: davantVerb },
    { clave: 'darrereVerb', etiqueta: 'Darrere verb', texto: darrereVerb },
    { clave: 'castella', etiqueta: 'Castellà', texto: castella },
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