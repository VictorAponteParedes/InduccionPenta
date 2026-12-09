import { useEffect, useMemo } from 'react'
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
    setSeccionActiva,
    completarInduccion,
  } = usePortalStore()

  useEffect(() => {
    document.title =
      vistaActiva === VISTA_PORTAL.PRE_INGRESO
        ? 'Bienvenida | PENTA AZETA'
        : 'Inducción Corporativa | PENTA AZETA'
  }, [vistaActiva])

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
        seccionActiva={seccionActiva}
        secciones={seccionesActuales}
        porcentajeProgreso={porcentajeInduccion}
        completada={induccionCompletada}
        alSeleccionarSeccion={setSeccionActiva}
      />

      {vistaActiva === VISTA_PORTAL.PRE_INGRESO ? (
        <main>
          <PreIngresoPage />
        </main>
      ) : (
        <InduccionPage
          induccionCompletada={induccionCompletada}
          alCompletarInduccion={completarInduccion}
        />
      )}
    </div>
  )
}

export default App
