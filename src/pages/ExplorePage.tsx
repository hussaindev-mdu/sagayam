import { PageHeader } from '../components/layout/PageHeader'
import { Destinations } from '../sections/Destinations'
import { FinalCTA } from '../sections/FinalCTA'
import { images } from '../data/images'
import { useLang } from '../i18n'

export default function ExplorePage() {
  const { t } = useLang()
  return (
    <>
      <PageHeader title={t('explore.pageH')} lead={t('explore.p')} img={images.beachDusk} />
      <Destinations withHeading={false} />
      <FinalCTA />
    </>
  )
}
