import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata.about')
  
  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: 'https://yourwallet.io/about-us',
      images: [
        {
          url: 'https://yourwallet.io/preview.png',
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: 'https://yourwallet.io/about-us',
    },
  }
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
} 