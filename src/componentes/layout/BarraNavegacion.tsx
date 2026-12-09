import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { AlertCircle, Check, CheckCircle2, Link2, Menu, X } from 'lucide-react'
import { useCopiarTexto } from '../../hooks/useCopiarTexto'
import { useScrollEstado } from '../../hooks/useScrollEstado'
import type { SeccionNav, VistaPortal } from '../../types/portal'
import { cn } from '../../utils/cn'
import { LogoPenta } from '../ui/LogoPenta'
import { MenuMovilNavegacion } from './MenuMovilNavegacion'
import { SelectorVistaPortal } from './SelectorVistaPortal'

interface BarraNavegacionProps {
  vistaActiva: VistaPortal
  seccionActiva: string
  secciones: readonly SeccionNav[]
  porcentajeProgreso?: number
  completada?: boolean
  alCambiarVista: (vista: VistaPortal) => void
  alSeleccionarSeccion: (id: string) => void
}

export const BarraNavegacion = ({
  vistaActiva,
  seccionActiva,
  secciones,
  porcentajeProgreso,
  completada = false,
  alCambiarVista,
  alSeleccionarSeccion,
}: BarraNavegacionProps) => {
  const [menuAbierto, setMenuAbierto] = useState<boolean>(false)
  const conScroll = useScrollEstado(24)
  const { claveCopiada, errorCopia, copiar } = useCopiarTexto(2200)

  const { scrollYProgress } = useScroll()
  const barraProgreso = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  })

  const irASeccion = (id: string): void => {
    alSeleccionarSeccion(id)
    setMenuAbierto(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const cambiarVista = (vista: VistaPortal): void => {
    alCambiarVista(vista)
    setMenuAbierto(false)
  }

  const copiarEnlaceVista = async (): Promise<void> => {
    const url = new URL(window.location.href)
    url.searchParams.set('vista', vistaActiva)
    url.hash = ''
    await copiar(url.toString(), 'enlace-vista')
  }

  const primeraSeccion = secciones[0]
  const enlaceCopiado = claveCopiada === 'enlace-vista'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        conScroll
          ? 'border-b border-[#c5d3eb]/60 bg-white/90 shadow-sm backdrop-blur-xl'
          : 'bg-white/60 backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            if (primeraSeccion) irASeccion(primeraSeccion.id)
          }}
          className="shrink-0 cursor-pointer focus:outline-none"
          aria-label="Ir al inicio de Portal Penta"
        >
          <LogoPenta tamanio="sm" />
        </button>

        <div className="hidden sm:block">
          <SelectorVistaPortal vistaActiva={vistaActiva} alCambiarVista={cambiarVista} />
        </div>

        <div className="flex items-center gap-2">
          {typeof porcentajeProgreso === 'number' && (
            <div className="hidden items-center gap-1.5 rounded-full border border-[#c5d3eb] bg-white px-3 py-1.5 text-xs font-semibold text-[#133263] md:flex">
              <CheckCircle2
                className={cn('h-3.5 w-3.5', completada ? 'text-emerald-600' : 'text-[#285cb0]')}
              />
              <span>{completada ? 'Completada' : `${porcentajeProgreso}% recorrido`}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => void copiarEnlaceVista()}
            title="Copiar enlace directo a esta vista"
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#c5d3eb] bg-white px-3 py-1.5 text-xs font-semibold text-[#133263] transition hover:bg-[#f3f6fc] sm:inline-flex"
          >
            {enlaceCopiado ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700">Link copiado</span>
              </>
            ) : errorCopia ? (
              <>
                <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                <span className="text-amber-700">Error al copiar</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5 text-[#285cb0]" />
                <span>Compartir</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#c5d3eb] bg-white/90 p-2 text-[#133263] shadow-2xs transition hover:bg-[#f3f6fc] lg:hidden"
            aria-label="Abrir menú de secciones"
          >
            {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Selector de vista dedicado en mobile para evitar encimamiento */}
      <div className="border-t border-[#e2e8f6]/70 px-4 py-2 sm:hidden">
        <SelectorVistaPortal
          vistaActiva={vistaActiva}
          alCambiarVista={cambiarVista}
          anchoCompleto
        />
      </div>

      <nav
        className="hidden border-t border-[#e2e8f6]/80 bg-white/75 px-4 py-1.5 lg:block"
        aria-label="Secciones de la vista actual"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-1">
          {secciones.map((sec) => {
            const activa = seccionActiva === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => irASeccion(sec.id)}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                  activa
                    ? 'bg-[#133263] text-white'
                    : 'text-slate-600 hover:bg-[#e2e8f6] hover:text-[#133263]',
                )}
              >
                {sec.etiqueta}
              </button>
            )
          })}
        </div>
      </nav>

      <motion.div
        style={{ scaleX: barraProgreso }}
        className="h-[3px] origin-left bg-gradient-to-r from-[#133263] via-[#285cb0] to-[#5a8de0]"
      />

      {menuAbierto && (
        <MenuMovilNavegacion
          secciones={secciones}
          seccionActiva={seccionActiva}
          enlaceCopiado={enlaceCopiado}
          errorCopia={errorCopia}
          alSeleccionarSeccion={irASeccion}
          alCopiarEnlace={() => void copiarEnlaceVista()}
        />
      )}
    </header>
  )
}
