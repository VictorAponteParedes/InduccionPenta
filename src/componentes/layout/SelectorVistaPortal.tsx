import { ClipboardList, Sparkles } from 'lucide-react'
import { VISTA_PORTAL, type VistaPortal } from '../../types/portal'
import { cn } from '../../utils/cn'

interface SelectorVistaPortalProps {
  vistaActiva: VistaPortal
  alCambiarVista: (vista: VistaPortal) => void
}

export const SelectorVistaPortal = ({
  vistaActiva,
  alCambiarVista,
}: SelectorVistaPortalProps) => {
  return (
    <div
      className="inline-flex items-center rounded-full border border-[#c5d3eb] bg-[#f3f6fc] p-1 shadow-2xs"
      role="tablist"
      aria-label="Cambiar etapa del portal"
    >
      <button
        type="button"
        role="tab"
        aria-selected={vistaActiva === VISTA_PORTAL.PRE_INGRESO}
        onClick={() => alCambiarVista(VISTA_PORTAL.PRE_INGRESO)}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-4',
          vistaActiva === VISTA_PORTAL.PRE_INGRESO
            ? 'bg-[#0c2244] text-white shadow-xs'
            : 'text-[#133263] hover:bg-white/70',
        )}
      >
        <ClipboardList className="h-3.5 w-3.5" />
        <span>Pre-Ingreso</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={vistaActiva === VISTA_PORTAL.INDUCCION}
        onClick={() => alCambiarVista(VISTA_PORTAL.INDUCCION)}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-4',
          vistaActiva === VISTA_PORTAL.INDUCCION
            ? 'bg-[#0c2244] text-white shadow-xs'
            : 'text-[#133263] hover:bg-white/70',
        )}
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>Inducción</span>
      </button>
    </div>
  )
}
