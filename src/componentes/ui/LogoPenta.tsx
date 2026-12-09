import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface LogoPentaProps {
  tamanio?: 'sm' | 'md' | 'lg'
  animado?: boolean
  className?: string
}

const ALTURAS_LOGO: Record<NonNullable<LogoPentaProps['tamanio']>, string> = {
  sm: 'h-9 sm:h-10',
  md: 'h-14 sm:h-16',
  lg: 'h-20 sm:h-28',
}

export const LogoPenta = ({
  tamanio = 'md',
  animado = false,
  className,
}: LogoPentaProps) => {
  return (
    <motion.img
      src="/logo-penta.jpg"
      alt="PENTA AZETA"
      initial={animado ? { opacity: 0, scale: 0.94 } : undefined}
      animate={animado ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      className={cn(
        'w-auto object-contain select-none mix-blend-multiply brightness-105 contrast-105',
        ALTURAS_LOGO[tamanio],
        className,
      )}
    />
  )
}
