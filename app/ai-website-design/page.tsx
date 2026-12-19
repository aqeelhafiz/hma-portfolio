import ServicePage, { serviceMetadata } from '@/components/service-page'
import { getServicePage } from '@/lib/site-data'

const page = getServicePage('ai-website-design')

export const metadata = serviceMetadata(page)

export default function Page() {
  return <ServicePage page={page} />
}
