import { motion } from 'framer-motion'
import { FileCheck2 } from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { cn } from '../../../utils/cn'
import { DOCUMENTOS_ENTREGA } from '../data/contenidoPreIngreso'
import { FORMATO_DOCUMENTO } from '../types/preIngreso'

export const SeccionDocumentosEntrega = () => {
  return (
    <section id="pre-documentos" className="scroll-mt-28 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Documentación Requerida"
          titulo="¿Qué Documentos Debo Entregar?"
          subtitulo="Te detallamos los 7 documentos que debés reunir y presentar al momento de tu ingreso en Penta."
        />

        <div className="rounded-3xl border border-[#c5d3eb] bg-gradient-to-b from-[#f8faff] to-white p-6 shadow-md sm:p-8">
          <ul className="space-y-3">
            {DOCUMENTOS_ENTREGA.map((doc, idx) => (
              <motion.li
                key={doc.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#c5d3eb]/80 bg-white px-5 py-4 shadow-2xs"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#edf1fa] text-[#1b4587]">
                    <FileCheck2 className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-bold text-[#0c2244] sm:text-base">
                    {doc.nombre}
                  </span>
                </div>

                <span
                  className={cn(
                    'shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase',
                    doc.formato === FORMATO_DOCUMENTO.ORIGINAL
                      ? 'bg-[#133263]/10 text-[#133263]'
                      : 'bg-slate-100 text-slate-600',
                  )}
                >
                  {doc.formato}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
