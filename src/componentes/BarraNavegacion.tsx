import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { CheckCircle2, Menu, X } from 'lucide-react'
import { SECCIONES_NAV } from '../datos/contenidoPenta'
import { useInduccionStore } from '../store/useInduccionStore'
import { LogoPenta } from './LogoPenta'

export const BarraNavegacion = () => {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [conScroll, setConScroll] = useState(false)

  const { seccionActiva, seccionesVisitadas, induccionCompletada, setSeccionActiva } =
    useInduccionStore()

  const { scrollYProgress } = useScroll()
  const barraProgreso = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  })

  useEffect(() => {
    const manejarScroll = () => {
      setConScroll(window.scrollY > 24)
    }
    window.addEventListener('scroll', manejarScroll, { passive: true })
    return () => window.removeEventListener('scroll', manejarScroll)
  }, [])

  const porcentaje = Math.min(
    100,
    Math.round((seccionesVisitadas.length / SECCIONES_NAV.length) * 100),
  )

  const irASeccion = (id: string) => {
    setSeccionActiva(id)
    setMenuAbierto(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        conScroll
          ? 'border-b border-[#c5d3eb]/60 bg-white/85 shadow-sm backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => irASeccion('inicio')}
          className="cursor-pointer focus:outline-none"
          aria-label="Ir al inicio de Inducción Penta"
        >
          <LogoPenta tamanio="sm" />
        </button>

        {/* Navegación Desktop */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Secciones de inducción">
          {SECCIONES_NAV.map((sec) => {
            const activa = seccionActiva === sec.id
            const visitada = seccionesVisitadas.includes(sec.id)
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => irASeccion(sec.id)}
                className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activa
                    ? 'bg-[#133263] text-white'
                    : visitada
                      ? 'text-[#133263] hover:bg-[#e2e8f6]'
                      : 'text-slate-600 hover:bg-[#e2e8f6]/70 hover:text-[#133263]'
                }`}
              >
                {sec.etiqueta}
              </button>
            )
          })}
        </nav>

        {/* Indicador de avance + botón móvil */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-[#c5d3eb] bg-[#f3f6fc] px-3 py-1.5 text-xs font-semibold text-[#133263] sm:flex">
            <CheckCircle2
              className={`h-4 w-4 ${induccionCompletada ? 'text-emerald-600' : 'text-[#285cb0]'}`}
            />
            <span>{induccionCompletada ? 'Inducción completada' : `${porcentaje}% recorrido`}</span>
          </div>

          <button
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#c5d3eb] bg-white/90 p-2 text-[#133263] shadow-xs transition hover:bg-[#f3f6fc] xl:hidden"
            aria-label="Abrir menú de navegación"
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

      {/* Menú móvil desplegable */}
      {menuAbierto && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-[#c5d3eb] bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl xl:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SECCIONES_NAV.map((sec) => {
              const activa = seccionActiva === sec.id
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => irASeccion(sec.id)}
                  className={`cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                    activa
                      ? 'bg-[#133263] text-white'
                      : 'bg-[#f3f6fc] text-[#0c2244] hover:bg-[#e2e8f6]'
                  }`}
                >
                  {sec.etiqueta}
                </button>
              )
            })}
          </div>
        </motion.div>
      )}
    </header>
  )
}
