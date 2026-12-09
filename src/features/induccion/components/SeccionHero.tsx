import { motion } from 'framer-motion'
import { ArrowDown, Building2, Sparkles, Users } from 'lucide-react'
import { LogoPenta } from '../../../componentes/ui/LogoPenta'
import { PatronArquitectonico } from '../../../componentes/ui/PatronArquitectonico'

export const SeccionHero = () => {
  const irAIdentidad = (): void => {
    const el = document.getElementById('identidad')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen scroll-mt-32 flex-col justify-center overflow-hidden bg-gradient-to-br from-[#e2e8f6] via-[#edf1fa] to-white pt-36 pb-16 sm:scroll-mt-28 sm:pt-28"
    >
      <PatronArquitectonico variante="hero" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex justify-center"
          >
            <LogoPenta tamanio="lg" animado />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#133263]/15 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-widest text-[#133263] uppercase shadow-xs backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#285cb0]" />
            <span>Inducción Corporativa</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-[2.15rem] font-extrabold tracking-tight text-[#0c2244] sm:text-6xl lg:text-7xl"
          >
            ¡¡BIENVENIDO/A!!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#133263]/85 sm:text-xl"
          >
            Somos una{' '}
            <strong className="font-semibold text-[#0c2244]">
              desarrolladora, administradora, comercializadora y operadora
            </strong>{' '}
            de centros urbanos comerciales de{' '}
            <strong className="font-semibold text-[#0c2244]">AZETA</strong>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <button
              type="button"
              onClick={irAIdentidad}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0c2244] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#0c2244]/20 transition-all hover:-translate-y-0.5 hover:bg-[#1b4587] hover:shadow-xl"
            >
              <span>Comenzar recorrido</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </button>

            <a
              href="#organigrama"
              className="inline-flex items-center gap-2 rounded-full border border-[#133263]/20 bg-white/80 px-6 py-4 text-sm font-semibold text-[#0c2244] backdrop-blur-md transition hover:border-[#133263]/40 hover:bg-white"
            >
              <span>Conocer el equipo</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-white/80 bg-white/75 p-5 text-left shadow-sm backdrop-blur-md">
              <Building2 className="h-5 w-5 text-[#1b4587]" />
              <p className="mt-3 text-2xl font-extrabold text-[#0c2244]">10 Unidades</p>
              <p className="mt-1 text-xs text-slate-600">Centros comerciales, oficinas y eventos</p>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/75 p-5 text-left shadow-sm backdrop-blur-md">
              <Sparkles className="h-5 w-5 text-[#1b4587]" />
              <p className="mt-3 text-2xl font-extrabold text-[#0c2244]">4 Pilares</p>
              <p className="mt-1 text-xs text-slate-600">
                Capital Humano, Digitalización, Innovación y Comercial
              </p>
            </div>
            <div className="rounded-2xl border border-white/80 bg-white/75 p-5 text-left shadow-sm backdrop-blur-md">
              <Users className="h-5 w-5 text-[#1b4587]" />
              <p className="mt-3 text-2xl font-extrabold text-[#0c2244]">Grupo AZETA</p>
              <p className="mt-1 text-xs text-slate-600">Cultura de liderazgo, ética y crecimiento</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
