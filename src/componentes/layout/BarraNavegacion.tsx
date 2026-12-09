import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { CheckCircle2, Menu, X } from 'lucide-react'
import { useScrollEstado } from '../../hooks/useScrollEstado'
import type { SeccionNav } from '../../types/portal'
import { cn } from '../../utils/cn'
import { LogoPenta } from '../ui/LogoPenta'
import { MenuMovilNavegacion } from './MenuMovilNavegacion'

interface BarraNavegacionProps {
  seccionActiva: string
  secciones: readonly SeccionNav[]
  porcentajeProgreso?: number
  completada?: boolean
  alSeleccionarSeccion: (id: string) => void
}

export const BarraNavegacion = ({
  seccionActiva,
  secciones,
  porcentajeProgreso,
  completada = false,
  alSeleccionarSeccion,
}: BarraNavegacionProps) => {
  const [menuAbierto, setMenuAbierto] = useState<boolean>(false)
  const conScroll = useScrollEstado(24)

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

  const primeraSeccion = secciones[0]

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        conScroll
          ? 'border-b border-[#c5d3eb]/60 bg-white/90 shadow-sm backdrop-blur-xl'
          : 'bg-white/65 backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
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

        {/* Navegación Desktop */}
        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Secciones de la página"
        >
          {secciones.map((sec) => {
            const activa = seccionActiva === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => irASeccion(sec.id)}
                className={cn(
                  'cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                  activa
                    ? 'bg-[#133263] text-white'
                    : 'text-slate-600 hover:bg-[#e2e8f6] hover:text-[#133263]',
                )}
              >
                {sec.etiqueta}
              </button>
            )
          })}
        </nav>

        {/* Progreso (si aplica) + Menú móvil */}
        <div className="flex items-center gap-2.5">
          {typeof porcentajeProgreso === 'number' && (
            <div className="hidden items-center gap-1.5 rounded-full border border-[#c5d3eb] bg-[#f3f6fc] px-3 py-1.5 text-xs font-semibold text-[#133263] sm:flex">
              <CheckCircle2
                className={cn('h-3.5 w-3.5', completada ? 'text-emerald-600' : 'text-[#285cb0]')}
              />
              <span>{completada ? 'Completada' : `${porcentajeProgreso}% recorrido`}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#c5d3eb] bg-white/90 p-2 text-[#133263] shadow-2xs transition hover:bg-[#f3f6fc] xl:hidden"
            aria-label="Abrir menú de secciones"
          >
            {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Barra de progreso de lectura */}
      <motion.div
        style={{ scaleX: barraProgreso }}
        className="h-[3px] origin-left bg-gradient-to-r from-[#133263] via-[#285cb0] to-[#5a8de0]"
      />

      {menuAbierto && (
        <MenuMovilNavegacion
          secciones={secciones}
          seccionActiva={seccionActiva}
          alSeleccionarSeccion={irASeccion}
        />
      )}
    </header>
  )
}
