import { Link } from 'react-router-dom'
import { PageHeader } from '../components/layout/PageHeader'
import { useLang } from '../i18n'

export default function NotFound() {
  const { t } = useLang()
  return (
    <PageHeader title={t('notfound.h')} lead={t('notfound.p')}>
      <Link to="/" className="btn btn-solid mt-9">{t('notfound.cta')}</Link>
    </PageHeader>
  )
}
