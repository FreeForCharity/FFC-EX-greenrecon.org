import type { Metadata } from 'next'
import { siteConfig, siteUrl } from '@/lib/site.config'

export const metadata: Metadata = {
  title: 'Donation Policy',
  description: `Donation Policy for ${siteConfig.name}`,
  alternates: { canonical: siteUrl('/donation-policy') },
}

// Follows the charity's own Get Involved page: no online donations yet, and no
// statement about tax deductibility.
export default function DonationPolicy() {
  return (
    <main id="main-content">
      <h1>Donation Policy</h1>
      <p>
        <em>Last Updated: December 25, 2026</em>
      </p>
      <p>
        {siteConfig.name} does not take donations through this website. No statement about tax
        deductibility is being made here.
      </p>
      <p>
        {siteConfig.name} plans to develop responsible fundraising opportunities. Before it takes
        donations here, this page will say how gifts are used, acknowledged and refunded.
      </p>
      <h2>Contact Us</h2>
      <p>
        To ask about supporting the organization, email{' '}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> or call{' '}
        <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a>.
      </p>
    </main>
  )
}
