import { HeroPreIngreso } from '../components/HeroPreIngreso'
import { SeccionAdmisionCierre } from '../components/SeccionAdmisionCierre'
import { SeccionDocumentosEntrega } from '../components/SeccionDocumentosEntrega'
import { SeccionExamenEpem } from '../components/SeccionExamenEpem'
import { SeccionOficinaAzeta } from '../components/SeccionOficinaAzeta'

export const PreIngresoPage = () => {
  return (
    <div className="bg-white text-[#0c2244]">
      <HeroPreIngreso />
      <SeccionOficinaAzeta />
      <SeccionExamenEpem />
      <SeccionDocumentosEntrega />
      <SeccionAdmisionCierre />
    </div>
  )
}
