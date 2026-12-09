import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface EncabezadoSeccionProps {
  etiqueta: string
  titulo: string
  subtitulo?: string
  centrado?: boolean
  oscuro?: boolean
  className?: string
}

export const EncabezadoSeccion = ({
  etiqueta,
  titulo,
  subtitulo,
  centrado = true,
  oscuro = false,
  className,
}: EncabezadoSeccionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-12 sm:mb-16',
        centrado ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left',
        className,
      )}
    >
      <span
        className={cn(
          'inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold tracking-widest uppercase',
          oscuro
            ? 'border border-white/20 bg-white/10 text-[#c5d3eb]'
            : 'border border-[#c5d3eb] bg-[#f3f6fc] text-[#1b4587]',
        )}
      >
        {etiqueta}
      </span>

      <h2
        className={cn(
          'mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl',
          oscuro ? 'text-white' : 'text-[#0c2244]',
        )}
      >
        {titulo}
      </h2>

      {subtitulo && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            oscuro ? 'text-slate-300' : 'text-slate-600',
          )}
        >
          {subtitulo}
        </p>
      )}
    </motion.div>
  )
}
