export interface CampoConfig {
  etiqueta: string;
  // Si el texto se ve al entrar en la página (por defecto, oculto)
  visibleInicial?: boolean;
}

export interface Pestanya {
  titulo: string;
  slug: string; // para la URL: "Pronoms febles" -> "pronoms-febles"
  campos: CampoConfig[]; // sin la columna Classificació
  filas: string[][]; // incluyen la columna Classificació (siempre la última)
  columnaClasificacion: number | null; // posición de Classificació en cada fila, o null si no existe
}

export type Filtro =
  | { tipo: 'todas' }
  | { tipo: 'vacias' }
  | { tipo: 'valor'; valor: string };