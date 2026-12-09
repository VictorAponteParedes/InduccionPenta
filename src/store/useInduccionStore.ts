import { create } from 'zustand'

interface InduccionState {
  seccionActiva: string
  seccionesVisitadas: string[]
  induccionCompletada: boolean
  setSeccionActiva: (id: string) => void
  registrarVisita: (id: string) => void
  completarInduccion: () => void
}

export const useInduccionStore = create<InduccionState>((set) => ({
  seccionActiva: 'inicio',
  seccionesVisitadas: ['inicio'],
  induccionCompletada: false,
  setSeccionActiva: (id) =>
    set((state) => ({
      seccionActiva: id,
      seccionesVisitadas: state.seccionesVisitadas.includes(id)
        ? state.seccionesVisitadas
        : [...state.seccionesVisitadas, id],
    })),
  registrarVisita: (id) =>
    set((state) => ({
      seccionesVisitadas: state.seccionesVisitadas.includes(id)
        ? state.seccionesVisitadas
        : [...state.seccionesVisitadas, id],
    })),
  completarInduccion: () => set({ induccionCompletada: true }),
}))
