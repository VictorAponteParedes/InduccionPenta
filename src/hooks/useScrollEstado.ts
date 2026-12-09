import { useEffect, useState } from 'react'

export const useScrollEstado = (umbralPx: number = 24): boolean => {
  const [conScroll, setConScroll] = useState<boolean>(false)

  useEffect(() => {
    const manejarScroll = (): void => {
      setConScroll(window.scrollY > umbralPx)
    }

    manejarScroll()
    window.addEventListener('scroll', manejarScroll, { passive: true })
    return () => window.removeEventListener('scroll', manejarScroll)
  }, [umbralPx])

  return conScroll
}
