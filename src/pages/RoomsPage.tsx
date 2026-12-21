import { PageHeader } from '../components/layout/PageHeader'
import { Accommodation } from '../sections/Accommodation'
import { Highlights } from '../sections/Highlights'
import { FinalCTA } from '../sections/FinalCTA'
import { images } from '../data/images'
import { useLang } from '../i18n'

export default function RoomsPage() {
  const { t } = useLang()
  return (
    <>
      <PageHeader title={t('rooms.pageH')} lead={t('rooms.pageP')} img={images.twinA} />
      <Accommodation withHeading={false} />
      <Highlights />
      <FinalCTA />
    </>
  )
}
