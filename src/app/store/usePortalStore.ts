import { create } from 'zustand'
import { VISTA_PORTAL, type VistaPortal } from '../../types/portal'

const leerVistaInicial = (): VistaPortal => {
  if (typeof window === 'undefined') return VISTA_PORTAL.PRE_INGRESO

  const ruta = window.location.pathname.toLowerCase().replace(/\/+$/, '')
  if (ruta === '/induccion') {
    return VISTA_PORTAL.INDUCCION
  }

  const params = new URLSearchParams(window.location.search)
  if (params.get('vista') === VISTA_PORTAL.INDUCCION) {
    return VISTA_PORTAL.INDUCCION
  }

  return VISTA_PORTAL.PRE_INGRESO
}

interface PortalState {
  vistaActiva: VistaPortal
  seccionActiva: string
  seccionesVisitadas: readonly string[]
  induccionCompletada: boolean
  setSeccionActiva: (id: string) => void
  completarInduccion: () => void
}

const vistaInicial = leerVistaInicial()

export const usePortalStore = create<PortalState>((set) => ({
  vistaActiva: vistaInicial,
  seccionActiva: vistaInicial === VISTA_PORTAL.PRE_INGRESO ? 'pre-bienvenida' : 'inicio',
  seccionesVisitadas: ['inicio'],
  induccionCompletada: false,
  setSeccionActiva: (id) =>
    set((state) => ({
      seccionActiva: id,
      seccionesVisitadas: state.seccionesVisitadas.includes(id)
        ? state.seccionesVisitadas
        : [...state.seccionesVisitadas, id],
    })),
  completarInduccion: () => set({ induccionCompletada: true }),
}))
