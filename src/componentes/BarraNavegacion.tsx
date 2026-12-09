import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Check, CheckCircle2, ClipboardList, Link2, Menu, Sparkles, X } from 'lucide-react'
import { SECCIONES_NAV } from '../datos/contenidoPenta'
import { SECCIONES_PRE_INGRESO } from '../datos/contenidoPreIngreso'
import { useInduccionStore } from '../store/useInduccionStore'
import { LogoPenta } from './LogoPenta'

export const BarraNavegacion = () => {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [conScroll, setConScroll] = useState(false)
  const [enlaceCopiado, setEnlaceCopiado] = useState(false)

  const {
    vistaActiva,
    seccionActiva,
    seccionesVisitadas,
    induccionCompletada,
    setVistaActiva,
    setSeccionActiva,
  } = useInduccionStore()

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

  const seccionesActuales =
    vistaActiva === 'pre-ingreso' ? SECCIONES_PRE_INGRESO : SECCIONES_NAV

  const porcentajeInduccion = Math.min(
    100,
    Math.round(
      (seccionesVisitadas.filter((id) => SECCIONES_NAV.some((s) => s.id === id)).length /
        SECCIONES_NAV.length) *
        100,
    ),
  )

  const irASeccion = (id: string) => {
    setSeccionActiva(id)
    setMenuAbierto(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const copiarEnlaceVista = async () => {
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('vista', vistaActiva)
      url.hash = ''
      await navigator.clipboard.writeText(url.toString())
      setEnlaceCopiado(true)
      window.setTimeout(() => setEnlaceCopiado(false), 2000)
    } catch {
      setEnlaceCopiado(false)
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        conScroll
          ? 'border-b border-[#c5d3eb]/60 bg-white/90 shadow-sm backdrop-blur-xl'
          : 'bg-white/60 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => irASeccion(seccionesActuales[0].id)}
          className="shrink-0 cursor-pointer focus:outline-none"
          aria-label="Ir al inicio de Portal Penta"
        >
          <LogoPenta tamanio="sm" />
        </button>

        {/* Selector de Vista Principal (Pre-Ingreso vs Inducción) */}
        <div
          className="inline-flex items-center rounded-full border border-[#c5d3eb] bg-[#f3f6fc] p-1 shadow-2xs"
          role="tablist"
          aria-label="Cambiar etapa del portal"
        >
          <button
            type="button"
            role="tab"
            aria-selected={vistaActiva === 'pre-ingreso'}
            onClick={() => {
              setVistaActiva('pre-ingreso')
              setMenuAbierto(false)
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-4 ${
              vistaActiva === 'pre-ingreso'
                ? 'bg-[#0c2244] text-white shadow-xs'
                : 'text-[#133263] hover:bg-white/70'
            }`}
          >
            <ClipboardList className="h-3.5 w-3.5" />
            <span>Pre-Ingreso</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={vistaActiva === 'induccion'}
            onClick={() => {
              setVistaActiva('induccion')
              setMenuAbierto(false)
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-4 ${
              vistaActiva === 'induccion'
                ? 'bg-[#0c2244] text-white shadow-xs'
                : 'text-[#133263] hover:bg-white/70'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Inducción</span>
          </button>
        </div>

        {/* Acciones derecha: Estado + Copiar enlace + Menú */}
        <div className="flex items-center gap-2">
          {vistaActiva === 'induccion' && (
            <div className="hidden items-center gap-1.5 rounded-full border border-[#c5d3eb] bg-white px-3 py-1.5 text-xs font-semibold text-[#133263] md:flex">
              <CheckCircle2
                className={`h-3.5 w-3.5 ${
                  induccionCompletada ? 'text-emerald-600' : 'text-[#285cb0]'
                }`}
              />
              <span>
                {induccionCompletada ? 'Completada' : `${porcentajeInduccion}% recorrido`}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={copiarEnlaceVista}
            title="Copiar enlace directo a esta vista"
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#c5d3eb] bg-white px-3 py-1.5 text-xs font-semibold text-[#133263] transition hover:bg-[#f3f6fc] sm:inline-flex"
          >
            {enlaceCopiado ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span className="text-emerald-700">Link copiado</span>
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

      {/* Sub-barra de secciones en Desktop */}
      <nav
        className="hidden border-t border-[#e2e8f6]/80 bg-white/75 px-4 py-1.5 lg:block"
        aria-label="Secciones de la vista actual"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-1">
          {seccionesActuales.map((sec) => {
            const activa = seccionActiva === sec.id
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => irASeccion(sec.id)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  activa
                    ? 'bg-[#133263] text-white'
                    : 'text-slate-600 hover:bg-[#e2e8f6] hover:text-[#133263]'
                }`}
              >
                {sec.etiqueta}
              </button>
            )
          })}
        </div>
      </nav>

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
          className="border-b border-[#c5d3eb] bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {seccionesActuales.map((sec) => {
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

          <button
            type="button"
            onClick={copiarEnlaceVista}
            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c5d3eb] bg-[#f8faff] px-4 py-2.5 text-xs font-bold text-[#133263]"
          >
            {enlaceCopiado ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span>Enlace de esta vista copiado</span>
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4 text-[#285cb0]" />
                <span>Copiar enlace directo de esta vista</span>
              </>
            )}
          </button>
        </motion.div>
      )}
    </header>
  )
}
