import { motion } from 'framer-motion'
import { Building2, Crown, Scale, Users } from 'lucide-react'
import { EncabezadoSeccion } from '../componentes/EncabezadoSeccion'
import { GERENTE_GENERAL, MIEMBROS_ORGANIGRAMA } from '../datos/contenidoPenta'

export const SeccionOrganigrama = () => {
  const shoppings = MIEMBROS_ORGANIGRAMA.filter((m) => m.grupo === 'shoppings')
  const corporativo = MIEMBROS_ORGANIGRAMA.filter((m) => m.grupo === 'corporativo')
  const legales = MIEMBROS_ORGANIGRAMA.filter((m) => m.grupo === 'legales')

  return (
    <section
      id="organigrama"
      className="relative overflow-hidden bg-gradient-to-b from-[#f3f6fc] via-white to-[#f3f6fc] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Estructura Organizacional"
          titulo="Organigrama PENTA S.A."
          subtitulo="Conocé a los líderes de cada unidad y gerencia que impulsan el día a día de la compañía."
        />

        {/* Nivel 1: Gerencia General */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="relative w-full max-w-sm rounded-2xl bg-gradient-to-br from-[#b91c1c] to-[#991b1b] p-6 text-center text-white shadow-xl shadow-red-900/20"
          >
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
              <Crown className="h-5 w-5" />
            </div>
            <p className="text-xs font-extrabold tracking-widest text-red-100 uppercase">
              {GERENTE_GENERAL.cargo}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold">
              {GERENTE_GENERAL.nombre}
            </h3>
          </motion.div>

          {/* Conector vertical */}
          <div aria-hidden="true" className="h-10 w-0.5 bg-[#133263]/30" />
          <div
            aria-hidden="true"
            className="hidden h-0.5 w-4/5 max-w-5xl bg-[#133263]/30 lg:block"
          />
        </div>

        {/* Nivel 2: Bloques por área con colores oficiales del PDF */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Gerencias de Centros Comerciales (Verde) */}
          <div className="lg:col-span-4">
            <div className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[#246b45]">
              <Building2 className="h-4 w-4" />
              <span>Gerencias de Centros Comerciales</span>
            </div>
            <div className="space-y-3">
              {shoppings.map((m, idx) => (
                <motion.div
                  key={m.nombre}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07 }}
                  whileHover={{ x: 4 }}
                  className="rounded-2xl bg-gradient-to-r from-[#2e8b57] to-[#247247] p-4 text-white shadow-md"
                >
                  <p className="text-[11px] font-bold tracking-wider text-emerald-100 uppercase">
                    {m.cargo}
                  </p>
                  <p className="mt-1 text-base font-extrabold">{m.nombre}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Gerencias Corporativas y RR.HH. (Dorado / Ocre) */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[#85600c]">
              <Users className="h-4 w-4" />
              <span>Gerencias Corporativas y D.O. – RR.HH.</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {corporativo.map((m, idx) => (
                <motion.div
                  key={m.nombre}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#9a7010] to-[#7c580a] p-4 text-white shadow-md"
                >
                  <p className="text-[11px] font-bold leading-snug tracking-wider text-amber-100 uppercase">
                    {m.cargo}
                  </p>
                  <p className="mt-2 text-base font-extrabold">{m.nombre}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Legales (Azul Noche) */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[#0c2244]">
              <Scale className="h-4 w-4" />
              <span>Legales</span>
            </div>
            <div className="space-y-3">
              {legales.map((m) => (
                <div key={m.nombre} className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -3 }}
                    className="w-full rounded-2xl bg-gradient-to-br from-[#0c1836] to-[#050b1c] p-5 text-white shadow-lg"
                  >
                    <p className="text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                      {m.cargo}
                    </p>
                    <p className="mt-1.5 text-lg font-extrabold">{m.nombre}</p>
                  </motion.div>

                  {m.reporteAdicional && (
                    <>
                      <div
                        aria-hidden="true"
                        className="h-8 border-l-2 border-dashed border-[#0c1836]/50"
                      />
                      <div className="w-full rounded-xl border border-[#0c1836]/20 bg-[#0c1836] px-4 py-3 text-center text-xs font-bold tracking-wide text-white shadow-sm">
                        {m.reporteAdicional}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
