import { useEffect } from 'react'
import { BarraNavegacion } from './componentes/BarraNavegacion'
import { SECCIONES_NAV } from './datos/contenidoPenta'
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
import { useInduccionStore } from './store/useInduccionStore'

export const App = () => {
  const setSeccionActiva = useInduccionStore((state) => state.setSeccionActiva)

  useEffect(() => {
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

    SECCIONES_NAV.forEach(({ id }) => {
      const elemento = document.getElementById(id)
      if (elemento) observador.observe(elemento)
    })

    return () => observador.disconnect()
  }, [setSeccionActiva])

  return (
    <div className="min-h-screen bg-white text-[#0c2244]">
      <BarraNavegacion />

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
    </div>
  )
}

export default App
