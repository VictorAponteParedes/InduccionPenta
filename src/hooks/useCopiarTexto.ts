import { useCallback, useRef, useState } from 'react'

export interface UseCopiarTextoReturn {
  claveCopiada: string | null
  errorCopia: string | null
  copiar: (texto: string, clave?: string) => Promise<boolean>
}

export const useCopiarTexto = (duracionMs: number = 2200): UseCopiarTextoReturn => {
  const [claveCopiada, setClaveCopiada] = useState<string | null>(null)
  const [errorCopia, setErrorCopia] = useState<string | null>(null)
  const temporizadorRef = useRef<number | null>(null)

  const limpiarTemporizador = (): void => {
    if (temporizadorRef.current !== null) {
      window.clearTimeout(temporizadorRef.current)
      temporizadorRef.current = null
    }
  }

  const copiar = useCallback(
    async (texto: string, clave: string = 'default'): Promise<boolean> => {
      limpiarTemporizador()
      setErrorCopia(null)

      try {
        if (!navigator.clipboard) {
          throw new Error('CLIPBOARD_UNAVAILABLE')
        }
        await navigator.clipboard.writeText(texto)
        setClaveCopiada(clave)
        temporizadorRef.current = window.setTimeout(() => {
          setClaveCopiada(null)
        }, duracionMs)
        return true
      } catch (error: unknown) {
        const mensaje =
          error instanceof Error && error.message === 'CLIPBOARD_UNAVAILABLE'
            ? 'Tu navegador no permite copiar automáticamente.'
            : 'No se pudo copiar automáticamente. Podés seleccionarlo manualmente.'
        setClaveCopiada(null)
        setErrorCopia(mensaje)
        temporizadorRef.current = window.setTimeout(() => {
          setErrorCopia(null)
        }, duracionMs + 1500)
        return false
      }
    },
    [duracionMs],
  )

  return { claveCopiada, errorCopia, copiar }
}
