import { useEffect } from 'react'

export const useObservadorSecciones = (
  idsSecciones: readonly string[],
  alActivarSeccion: (id: string) => void,
): void => {
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            alActivarSeccion(entrada.target.id)
          }
        })
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.05,
      },
    )

    idsSecciones.forEach((id) => {
      const elemento = document.getElementById(id)
      if (elemento) {
        observador.observe(elemento)
      }
    })

    return () => observador.disconnect()
  }, [idsSecciones, alActivarSeccion])
}
