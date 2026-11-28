import { create } from 'zustand';
import { leerHoja } from '../services/hojaGoogle';
import { Pestanya } from '../types';

type Estado = 'inicial' | 'cargando' | 'listo' | 'error';

interface HojaState {
  estado: Estado;
  error: string | null;
  pestanyes: Pestanya[];
  cargar: () => Promise<void>;
}

export const useHojaStore = create<HojaState>((set, get) => ({
  estado: 'inicial',
  error: null,
  pestanyes: [],
  cargar: async () => {
    // Evita lecturas duplicadas (por ejemplo, el doble efecto de StrictMode en desarrollo)
    const { estado } = get();
    if (estado === 'cargando' || estado === 'listo') return;

    set({ estado: 'cargando', error: null });
    try {
      const pestanyes = await leerHoja();
      set({ pestanyes, estado: 'listo' });
    } catch (e) {
      set({
        estado: 'error',
        error: e instanceof Error ? e.message : 'Error desconegut.',
      });
    }
  },
}));