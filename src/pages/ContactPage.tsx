import { PageHeader } from '../components/layout/PageHeader'
import { ContactSection } from '../sections/ContactSection'
import { FinalCTA } from '../sections/FinalCTA'
import { images } from '../data/images'
import { useLang } from '../i18n'

export default function ContactPage() {
  const { t } = useLang()
  return (
    <>
      <PageHeader title={t('contact.h')} lead={t('contact.pageP')} img={images.beachDusk} />
      <ContactSection showHeading={false} />
      <FinalCTA />
    </>
  )
}
