import { Pestanya } from '../types';

const BASE = 'https://sheets.googleapis.com/v4/spreadsheets';
const SHEET_ID = process.env.REACT_APP_SHEET_ID;
const API_KEY = process.env.REACT_APP_SHEETS_API_KEY;

interface FormatoTexto {
  bold?: boolean;
  underline?: boolean;
}
interface MetaRespuesta {
  sheets?: { properties: { title: string; hidden?: boolean } }[];
}
interface GridRespuesta {
  sheets?: {
    properties: { title: string };
    data?: {
      rowData?: { values?: { effectiveFormat?: { textFormat?: FormatoTexto } }[] }[];
    }[];
  }[];
}
interface ValuesRespuesta {
  valueRanges?: { values?: string[][] }[];
}

async function pedir<T>(url: string): Promise<T> {
  const resp = await fetch(url);
  if (!resp.ok) {
    let detalle = '';
    try {
      const cuerpo = await resp.json();
      detalle = cuerpo?.error?.message ?? '';
    } catch {
      // sin detalle
    }
    throw new Error(`Error ${resp.status} en llegir el full de càlcul. ${detalle}`);
  }
  return resp.json() as Promise<T>;
}

function crearSlug(titulo: string, usados: Set<string>): string {
  const base =
    titulo
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'pestanya';
  let slug = base;
  let n = 2;
  while (usados.has(slug)) slug = `${base}-${n++}`;
  usados.add(slug);
  return slug;
}

const normalizar = (t: string) =>
  t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();

function procesarPestanya(
  titulo: string,
  filas: string[][],
  formatos: FormatoTexto[],
  usados: Set<string>
): Pestanya | null {
  // Cabecera: hasta la primera celda sin texto
  const etiquetas: string[] = [];
  for (const celda of filas[0] ?? []) {
    if (!celda || celda.trim() === '') break;
    etiquetas.push(celda.trim());
  }
  if (etiquetas.length === 0) return null;

  const n = etiquetas.length;

  // La columna "Classificació" es siempre la última de la cabecera
  const tieneClasificacion = normalizar(etiquetas[n - 1]) === 'classificacio';
  const nCampos = tieneClasificacion ? n - 1 : n;
  if (nCampos === 0) return null;

  // Datos: desde la fila 2 hasta la primera fila sin texto en las n columnas
  const datos: string[][] = [];
  for (const fila of filas.slice(1)) {
    const celdas = Array.from({ length: n }, (_, i) => fila[i] ?? '');
    if (celdas.every((c) => c.trim() === '')) break;
    datos.push(celdas);
  }

  return {
    titulo,
    slug: crearSlug(titulo, usados),
    campos: etiquetas.slice(0, nCampos).map((etiqueta, i) => ({
      etiqueta,
      visibleInicial: formatos[i]?.bold === true && formatos[i]?.underline === true,
    })),
    filas: datos,
    columnaClasificacion: tieneClasificacion ? n - 1 : null,
  };
}

export async function leerHoja(): Promise<Pestanya[]> {
  if (!SHEET_ID || !API_KEY) {
    throw new Error(
      'Falten REACT_APP_SHEET_ID o REACT_APP_SHEETS_API_KEY al fitxer .env (i cal reiniciar npm start).'
    );
  }

  // 1. Títulos de las pestañas (sin las ocultas)
  const meta = await pedir<MetaRespuesta>(
    `${BASE}/${SHEET_ID}?fields=${encodeURIComponent('sheets.properties(title,hidden)')}&key=${API_KEY}`
  );
  const titulos = (meta.sheets ?? [])
    .filter((s) => !s.properties.hidden)
    .map((s) => s.properties.title);
  if (titulos.length === 0) return [];

  const rangos = (sufijo: string) =>
    titulos
      .map((t) => `ranges=${encodeURIComponent(`'${t.replace(/'/g, "''")}'${sufijo}`)}`)
      .join('&');

  const camposFormato = encodeURIComponent(
    'sheets(properties.title,data.rowData.values.effectiveFormat.textFormat(bold,underline))'
  );

  // 2. Formato de la primera fila y 3. datos de todas las pestañas, en paralelo
  const [formatos, valores] = await Promise.all([
    pedir<GridRespuesta>(
      `${BASE}/${SHEET_ID}?${rangos('!1:1')}&includeGridData=true&fields=${camposFormato}&key=${API_KEY}`
    ),
    pedir<ValuesRespuesta>(
      `${BASE}/${SHEET_ID}/values:batchGet?${rangos('')}&majorDimension=ROWS&key=${API_KEY}`
    ),
  ]);

  const usados = new Set<string>();
  const pestanyes: Pestanya[] = [];

  titulos.forEach((titulo, i) => {
    const filas = valores.valueRanges?.[i]?.values ?? [];
    const hoja = formatos.sheets?.find((s) => s.properties.title === titulo);
    const celdas = hoja?.data?.[0]?.rowData?.[0]?.values ?? [];
    const formatosFila1 = celdas.map((c) => c.effectiveFormat?.textFormat ?? {});
    const pestanya = procesarPestanya(titulo, filas, formatosFila1, usados);
    if (pestanya) pestanyes.push(pestanya);
  });

  return pestanyes;
}