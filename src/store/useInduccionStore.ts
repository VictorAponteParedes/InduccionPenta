import { create } from 'zustand'
import type { VistaPortal } from '../tipos/induccion'

const leerVistaInicial = (): VistaPortal => {
  if (typeof window === 'undefined') return 'pre-ingreso'
  const params = new URLSearchParams(window.location.search)
  const vistaParam = params.get('vista')
  if (vistaParam === 'induccion' || vistaParam === 'pre-ingreso') {
    return vistaParam
  }
  return 'pre-ingreso'
}

interface InduccionState {
  vistaActiva: VistaPortal
  seccionActiva: string
  seccionesVisitadas: string[]
  induccionCompletada: boolean
  setVistaActiva: (vista: VistaPortal) => void
  setSeccionActiva: (id: string) => void
  registrarVisita: (id: string) => void
  completarInduccion: () => void
}

export const useInduccionStore = create<InduccionState>((set) => ({
  vistaActiva: leerVistaInicial(),
  seccionActiva: 'inicio',
  seccionesVisitadas: ['inicio'],
  induccionCompletada: false,
  setVistaActiva: (vista) => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('vista', vista)
      window.history.replaceState({}, '', url.toString())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    set({
      vistaActiva: vista,
      seccionActiva: vista === 'pre-ingreso' ? 'pre-bienvenida' : 'inicio',
    })
  },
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
