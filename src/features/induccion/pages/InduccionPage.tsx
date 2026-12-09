import { SeccionBeneficios } from '../components/SeccionBeneficios'
import { SeccionCierre } from '../components/SeccionCierre'
import { SeccionCompensacion } from '../components/SeccionCompensacion'
import { SeccionEcosistema } from '../components/SeccionEcosistema'
import { SeccionEtica } from '../components/SeccionEtica'
import { SeccionHero } from '../components/SeccionHero'
import { SeccionIdentidad } from '../components/SeccionIdentidad'
import { SeccionInformacionGeneral } from '../components/SeccionInformacionGeneral'
import { SeccionLideres } from '../components/SeccionLideres'
import { SeccionOrganigrama } from '../components/SeccionOrganigrama'
import { SeccionPilares } from '../components/SeccionPilares'

interface InduccionPageProps {
  induccionCompletada: boolean
  alCompletarInduccion: () => void
}

export const InduccionPage = ({
  induccionCompletada,
  alCompletarInduccion,
}: InduccionPageProps) => {
  return (
    <>
      <main>
        <SeccionHero />
        <SeccionIdentidad />
        <SeccionPilares />
        <SeccionLideres />
        <SeccionEcosistema />
        <SeccionInformacionGeneral />
        <SeccionBeneficios />
        <SeccionCompensacion />
        <SeccionOrganigrama />
        <SeccionEtica />
      </main>
      <SeccionCierre
        induccionCompletada={induccionCompletada}
        alCompletarInduccion={alCompletarInduccion}
      />
    </>
  )
}
