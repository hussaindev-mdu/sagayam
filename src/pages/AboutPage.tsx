import { PageHeader } from '../components/layout/PageHeader'
import { OurStory } from '../sections/OurStory'
import { Highlights } from '../sections/Highlights'
import { FinalCTA } from '../sections/FinalCTA'
import { images } from '../data/images'
import { useLang } from '../i18n'

export default function AboutPage() {
  const { t } = useLang()
  return (
    <>
      <PageHeader title={t('about.h')} lead={t('about.p')} img={images.corridorDoor} />
      <OurStory />
      <Highlights />
      <FinalCTA />
    </>
  )
}
