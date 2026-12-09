import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

interface PatronArquitectonicoProps {
  variante?: 'hero' | 'banda'
  className?: string
}

export const PatronArquitectonico = ({
  variante = 'banda',
  className,
}: PatronArquitectonicoProps) => {
  if (variante === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      >
        <svg
          className="absolute -left-16 top-0 h-full w-[420px] opacity-80 sm:w-[540px]"
          viewBox="0 0 400 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="pentaArcA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9DB2D6" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E2E8F6" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="pentaArcB" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8AA3CE" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#E2E8F6" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path d="M0 0 H200 L0 200 Z" fill="url(#pentaArcA)" />
          <path d="M200 0 A200 200 0 0 1 400 200 A200 200 0 0 1 200 400 Z" fill="url(#pentaArcB)" />
          <path d="M0 200 H200 A200 200 0 0 1 0 400 Z" fill="url(#pentaArcA)" />
          <rect x="0" y="400" width="200" height="400" fill="url(#pentaArcB)" />
          <path d="M200 400 H400 V600 A200 200 0 0 1 200 400 Z" fill="url(#pentaArcA)" />
        </svg>

        <motion.svg
          viewBox="0 0 160 200"
          fill="none"
          className="absolute -right-8 bottom-12 h-64 w-52 opacity-20 sm:right-12 sm:h-80 sm:w-64"
          animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M42 26 L104 8 L142 36 L142 132 L76 188 L18 144 L18 64 Z"
            stroke="#133263"
            strokeWidth="1.5"
          />
          <path
            d="M42 26 L86 48 L142 36 M86 48 L86 150 L142 132 M18 144 L86 150 L76 188"
            stroke="#133263"
            strokeWidth="1.2"
          />
        </motion.svg>
      </div>
    )
  }

  return (
    <div aria-hidden="true" className={cn('pointer-events-none w-full overflow-hidden', className)}>
      <svg
        viewBox="0 0 1200 110"
        fill="none"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-16"
      >
        <defs>
          <linearGradient id="bandaGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C4D2EA" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#EEF2FA" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        {[0, 150, 300, 450, 600, 750, 900, 1050].map((x, idx) => (
          <path
            key={x}
            d={
              idx % 2 === 0
                ? `M${x} 110 A150 110 0 0 1 ${x + 150} 0 V110 Z`
                : `M${x} 0 A150 110 0 0 1 ${x + 150} 110 H${x} Z`
            }
            fill="url(#bandaGrad)"
          />
        ))}
      </svg>
    </div>
  )
}
