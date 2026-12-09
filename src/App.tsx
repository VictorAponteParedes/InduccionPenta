import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BarraNavegacion } from './componentes/BarraNavegacion'
import { SECCIONES_NAV } from './datos/contenidoPenta'
import { SECCIONES_PRE_INGRESO } from './datos/contenidoPreIngreso'
import { SeccionBeneficios } from './secciones/SeccionBeneficios'
import { SeccionCierre } from './secciones/SeccionCierre'
import { SeccionCompensacion } from './secciones/SeccionCompensacion'
import { SeccionEcosistema } from './secciones/SeccionEcosistema'
import { SeccionEtica } from './secciones/SeccionEtica'
import { SeccionHero } from './secciones/SeccionHero'
import { SeccionIdentidad } from './secciones/SeccionIdentidad'
import { SeccionInformacionGeneral } from './secciones/SeccionInformacionGeneral'
import { SeccionLideres } from './secciones/SeccionLideres'
import { SeccionOrganigrama } from './secciones/SeccionOrganigrama'
import { SeccionPilares } from './secciones/SeccionPilares'
import { VistaPreIngreso } from './secciones/VistaPreIngreso'
import { useInduccionStore } from './store/useInduccionStore'

export const App = () => {
  const vistaActiva = useInduccionStore((state) => state.vistaActiva)
  const setSeccionActiva = useInduccionStore((state) => state.setSeccionActiva)

  useEffect(() => {
    const secciones =
      vistaActiva === 'pre-ingreso' ? SECCIONES_PRE_INGRESO : SECCIONES_NAV

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setSeccionActiva(entrada.target.id)
          }
        })
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.05,
      },
    )

    secciones.forEach(({ id }) => {
      const elemento = document.getElementById(id)
      if (elemento) observador.observe(elemento)
    })

    return () => observador.disconnect()
  }, [vistaActiva, setSeccionActiva])

  return (
    <div className="min-h-screen bg-white text-[#0c2244]">
      <BarraNavegacion />

      <AnimatePresence mode="wait">
        {vistaActiva === 'pre-ingreso' ? (
          <motion.main
            key="vista-pre-ingreso"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <VistaPreIngreso />
          </motion.main>
        ) : (
          <motion.div
            key="vista-induccion"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <main>
              <SeccionHero />
              <SeccionIdentidad />
              <SeccionPilares />
              <SeccionLideres />
              <SeccionEcosistema />
              <SeccionInformacionGeneral />
              <SeccionBeneficios />
              <SeccionCompensacion />
              <SeccionOrganigrama />
              <SeccionEtica />
            </main>
            <SeccionCierre />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
