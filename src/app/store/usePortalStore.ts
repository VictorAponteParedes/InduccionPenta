import { create } from 'zustand'
import { VISTA_PORTAL, type VistaPortal } from '../../types/portal'

const leerVistaInicial = (): VistaPortal => {
  if (typeof window === 'undefined') return VISTA_PORTAL.PRE_INGRESO
  const params = new URLSearchParams(window.location.search)
  const vistaParam = params.get('vista')
  if (vistaParam === VISTA_PORTAL.INDUCCION || vistaParam === VISTA_PORTAL.PRE_INGRESO) {
    return vistaParam
  }
  return VISTA_PORTAL.PRE_INGRESO
}

interface PortalState {
  vistaActiva: VistaPortal
  seccionActiva: string
  seccionesVisitadas: readonly string[]
  induccionCompletada: boolean
  setVistaActiva: (vista: VistaPortal) => void
  setSeccionActiva: (id: string) => void
  completarInduccion: () => void
}

export const usePortalStore = create<PortalState>((set) => ({
  vistaActiva: leerVistaInicial(),
  seccionActiva: 'pre-bienvenida',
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
      seccionActiva: vista === VISTA_PORTAL.PRE_INGRESO ? 'pre-bienvenida' : 'inicio',
    })
  },
  setSeccionActiva: (id) =>
    set((state) => ({
      seccionActiva: id,
      seccionesVisitadas: state.seccionesVisitadas.includes(id)
        ? state.seccionesVisitadas
        : [...state.seccionesVisitadas, id],
    })),
  completarInduccion: () => set({ induccionCompletada: true }),
}))
