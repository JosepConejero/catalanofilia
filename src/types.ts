export interface CampoConfig {
  etiqueta: string;
  // Si el texto se ve al entrar en la página (por defecto, oculto)
  visibleInicial?: boolean;
}

export interface Pestanya {
  titulo: string;
  slug: string; // para la URL: "Pronoms febles" -> "pronoms-febles"
  campos: CampoConfig[];
  filas: string[][];
}