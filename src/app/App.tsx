import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BarraNavegacion } from '../componentes/layout/BarraNavegacion'
import { InduccionPage, SECCIONES_INDUCCION } from '../features/induccion'
import { PreIngresoPage, SECCIONES_PRE_INGRESO } from '../features/pre-ingreso'
import { useObservadorSecciones } from '../hooks/useObservadorSecciones'
import { VISTA_PORTAL } from '../types/portal'
import { usePortalStore } from './store/usePortalStore'

export const App = () => {
  const {
    vistaActiva,
    seccionActiva,
    seccionesVisitadas,
    induccionCompletada,
    setVistaActiva,
    setSeccionActiva,
    completarInduccion,
  } = usePortalStore()

  const seccionesActuales =
    vistaActiva === VISTA_PORTAL.PRE_INGRESO ? SECCIONES_PRE_INGRESO : SECCIONES_INDUCCION

  const idsSecciones = useMemo(
    () => seccionesActuales.map((seccion) => seccion.id),
    [seccionesActuales],
  )

  useObservadorSecciones(idsSecciones, setSeccionActiva)

  const porcentajeInduccion = useMemo((): number | undefined => {
    if (vistaActiva !== VISTA_PORTAL.INDUCCION) return undefined
    const visitadasEnInduccion = seccionesVisitadas.filter((id) =>
      SECCIONES_INDUCCION.some((sec) => sec.id === id),
    ).length
    return Math.min(100, Math.round((visitadasEnInduccion / SECCIONES_INDUCCION.length) * 100))
  }, [vistaActiva, seccionesVisitadas])

  return (
    <div className="min-h-screen bg-white text-[#0c2244]">
      <BarraNavegacion
        vistaActiva={vistaActiva}
        seccionActiva={seccionActiva}
        secciones={seccionesActuales}
        porcentajeProgreso={porcentajeInduccion}
        completada={induccionCompletada}
        alCambiarVista={setVistaActiva}
        alSeleccionarSeccion={setSeccionActiva}
      />

      <AnimatePresence mode="wait">
        {vistaActiva === VISTA_PORTAL.PRE_INGRESO ? (
          <motion.main
            key="vista-pre-ingreso"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <PreIngresoPage alIrAInduccion={() => setVistaActiva(VISTA_PORTAL.INDUCCION)} />
          </motion.main>
        ) : (
          <motion.div
            key="vista-induccion"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <InduccionPage
              induccionCompletada={induccionCompletada}
              alCompletarInduccion={completarInduccion}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
