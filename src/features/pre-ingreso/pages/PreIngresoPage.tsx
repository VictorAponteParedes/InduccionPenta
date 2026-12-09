import { HeroPreIngreso } from '../components/HeroPreIngreso'
import { SeccionAdmisionCierre } from '../components/SeccionAdmisionCierre'
import { SeccionDocumentosEntrega } from '../components/SeccionDocumentosEntrega'
import { SeccionExamenEpem } from '../components/SeccionExamenEpem'
import { SeccionOficinaAzeta } from '../components/SeccionOficinaAzeta'

interface PreIngresoPageProps {
  alIrAInduccion: () => void
}

export const PreIngresoPage = ({ alIrAInduccion }: PreIngresoPageProps) => {
  return (
    <div className="bg-white text-[#0c2244]">
      <HeroPreIngreso />
      <SeccionOficinaAzeta />
      <SeccionExamenEpem />
      <SeccionDocumentosEntrega />
      <SeccionAdmisionCierre alIrAInduccion={alIrAInduccion} />
    </div>
  )
}
