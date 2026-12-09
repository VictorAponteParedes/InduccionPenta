import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Info,
  Shirt,
  Sun,
  TrendingUp,
  Utensils,
  Wallet,
} from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { cn } from '../../../utils/cn'
import { INFO_GENERAL } from '../data/contenidoPenta'
import type { ItemInfoGeneral } from '../types/induccion'

const renderIconoInfo = (icono: ItemInfoGeneral['icono'], activo: boolean): ReactNode => {
  const clase = cn('h-5 w-5', activo ? 'text-white' : 'text-[#1b4587]')
  switch (icono) {
    case 'wallet':
      return <Wallet className={clase} />
    case 'sun':
      return <Sun className={clase} />
    case 'shirt':
      return <Shirt className={clase} />
    case 'clock':
      return <Clock className={clase} />
    case 'utensils':
      return <Utensils className={clase} />
    case 'graduation':
      return <GraduationCap className={clase} />
    case 'trending':
      return <TrendingUp className={clase} />
  }
}

export const SeccionInformacionGeneral = () => {
  const primerItem = INFO_GENERAL[0]
  const [activoId, setActivoId] = useState<string>(primerItem?.id ?? '')

  const itemActivo = INFO_GENERAL.find((item) => item.id === activoId) ?? primerItem

  return (
    <section id="informacion" className="relative scroll-mt-28 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Guía del Colaborador"
          titulo="Información General"
          subtitulo="Todo lo que necesitás saber desde tu primer día sobre salario, vacaciones, uniforme, comedor y desarrollo profesional."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {INFO_GENERAL.map((item) => {
              const activo = item.id === activoId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivoId(item.id)}
                  className={cn(
                    'flex cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200',
                    activo
                      ? 'border-[#0c2244] bg-[#0c2244] text-white shadow-lg shadow-[#0c2244]/20'
                      : 'border-[#c5d3eb]/80 bg-[#f8faff] text-[#0c2244] hover:border-[#1b4587]/40 hover:bg-[#edf1fa]',
                  )}
                >
                  <div
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
                      activo ? 'bg-white/15' : 'bg-white shadow-xs',
                    )}
                  >
                    {renderIconoInfo(item.icono, activo)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold">{item.titulo}</h3>
                    <p
                      className={cn(
                        'mt-0.5 truncate text-xs',
                        activo ? 'text-[#c5d3eb]' : 'text-slate-600',
                      )}
                    >
                      {item.resumen}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {itemActivo && (
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={itemActivo.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-full flex-col justify-between rounded-3xl border border-[#c5d3eb] bg-gradient-to-br from-[#f8faff] via-white to-[#edf1fa]/50 p-7 shadow-md sm:p-10"
                >
                  <div>
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#133263] shadow-md">
                      {renderIconoInfo(itemActivo.icono, true)}
                    </div>

                    <h3 className="mt-6 text-2xl font-extrabold text-[#0c2244] sm:text-3xl">
                      {itemActivo.titulo}
                    </h3>
                    <p className="mt-2 text-base font-medium text-[#1b4587]">
                      {itemActivo.resumen}
                    </p>

                    <ul className="mt-6 space-y-4">
                      {itemActivo.detalles.map((detalle) => (
                        <li
                          key={detalle}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#285cb0]" />
                          <span>{detalle}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {itemActivo.notaImportante && (
                    <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#1b4587]/25 bg-[#e2e8f6]/70 p-4 text-sm font-medium text-[#0c2244]">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1b4587]" />
                      <span>{itemActivo.notaImportante}</span>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
