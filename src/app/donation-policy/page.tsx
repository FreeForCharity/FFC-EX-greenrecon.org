import type { Metadata } from 'next'
import { publishedPhone, siteConfig, siteUrl } from '@/lib/site.config'
import ContactEmail from '@/components/ui/ContactEmail'
import ContactLocation, { hasContactLocation } from '@/components/ui/ContactLocation'

export const metadata: Metadata = {
  title: 'Donation Policy',
  description: `Donation Policy for ${siteConfig.name}`,
  alternates: { canonical: siteUrl('/donation-policy') },
}

// Follows the charity's own Get Involved page: no online donations yet, and no
// statement about tax deductibility.
export default function DonationPolicy() {
  const name = siteConfig.name
  const phone = publishedPhone()
  return (
    <main id="main-content">
      <h1>{name} Donation Policy</h1>
      <p>
        <em>Last Updated: December 25, 2026</em>
      </p>
      <p>
        {name} does not take donations through this website. No statement about tax deductibility is
        being made here.
      </p>
      <p>
        {name} plans to develop responsible fundraising opportunities. Before it takes donations
        here, this page will say how gifts are used, acknowledged and refunded.
      </p>
      <h2>Contact Us</h2>
      <p>To ask about supporting the organization, contact {name}:</p>
      <ul>
        <li>
          Email: <ContactEmail email={siteConfig.contactEmail} className="underline" />
        </li>
        {phone && (
          <li>
            Phone: <a href={`tel:${phone.tel}`}>{phone.display}</a>
          </li>
        )}
        {hasContactLocation() && (
          <li>
            Location: <ContactLocation />
          </li>
        )}
      </ul>
    </main>
  )
}
