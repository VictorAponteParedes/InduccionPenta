import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface LogoPentaProps {
  tamanio?: 'sm' | 'md' | 'lg'
  variante?: 'azul' | 'blanco'
  animado?: boolean
  className?: string
}

const ESCALAS_LOGO: Record<
  NonNullable<LogoPentaProps['tamanio']>,
  { svg: string; titulo: string; sub: string }
> = {
  sm: { svg: 'h-9 w-8', titulo: 'text-xl tracking-[0.28em]', sub: 'text-[8px] tracking-[0.32em]' },
  md: { svg: 'h-12 w-10', titulo: 'text-2xl tracking-[0.3em]', sub: 'text-[9px] tracking-[0.36em]' },
  lg: {
    svg: 'h-20 w-16 sm:h-24 sm:w-20',
    titulo: 'text-4xl sm:text-5xl tracking-[0.32em]',
    sub: 'text-xs sm:text-sm tracking-[0.38em]',
  },
}

export const LogoPenta = ({
  tamanio = 'md',
  variante = 'azul',
  animado = false,
  className,
}: LogoPentaProps) => {
  const colorTrazo = variante === 'blanco' ? '#ffffff' : '#133263'
  const colorTexto = variante === 'blanco' ? 'text-white' : 'text-[#133263]'
  const escala = ESCALAS_LOGO[tamanio]

  const animacionTrazo = animado
    ? {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {}

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <motion.svg
        viewBox="0 0 64 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={escala.svg}
        aria-hidden="true"
        whileHover={{ rotate: [-1, 2, 0], scale: 1.04 }}
        transition={{ duration: 0.4 }}
      >
        <motion.path
          d="M18 14 L42 6 L56 16 L56 54 L30 78 L8 60 L8 28 Z"
          stroke={colorTrazo}
          strokeWidth="2.1"
          strokeLinejoin="round"
          {...animacionTrazo}
        />
        <motion.path
          d="M18 14 L34 22 L56 16"
          stroke={colorTrazo}
          strokeWidth="1.7"
          strokeLinejoin="round"
          {...animacionTrazo}
        />
        <motion.path
          d="M34 22 L34 62 L56 54"
          stroke={colorTrazo}
          strokeWidth="1.7"
          strokeLinejoin="round"
          {...animacionTrazo}
        />
        <motion.path
          d="M8 60 L34 62 L30 78"
          stroke={colorTrazo}
          strokeWidth="1.7"
          strokeLinejoin="round"
          {...animacionTrazo}
        />
        <motion.path
          d="M42 6 L42 46 L56 54"
          stroke={colorTrazo}
          strokeWidth="1.4"
          strokeOpacity="0.65"
          strokeLinejoin="round"
          {...animacionTrazo}
        />
        <motion.path
          d="M42 46 L20 69 L8 60"
          stroke={colorTrazo}
          strokeWidth="1.4"
          strokeOpacity="0.65"
          strokeLinejoin="round"
          {...animacionTrazo}
        />
      </motion.svg>

      <div className={cn('flex flex-col leading-none', colorTexto)}>
        <span className={cn('font-light', escala.titulo)}>PENTA</span>
        <span className={cn('mt-1 self-end font-semibold', escala.sub)}>AZETA</span>
      </div>
    </div>
  )
}
