import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata.swap')
  
  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: 'https://yourwallet.io/swap',
      images: [
        {
          url: 'https://yourwallet.io/preview.png',
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: 'https://yourwallet.io/swap',
    },
  }
}

export default function SwapLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
} 