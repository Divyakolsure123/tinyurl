import { redirect, notFound } from 'next/navigation'
import { getLinksCollection } from '@/lib/mongodb'

interface RedirectPageProps {
  params: Promise<{
    code: string
  }>
}

export async function generateStaticParams() {
  return []
}

export const dynamic = 'force-dynamic'

export default async function RedirectPage({ params }: RedirectPageProps) {
  const { code } = await params

  const linksCollection = await getLinksCollection()

  const link = await linksCollection.findOneAndUpdate(
    { code },
    {
      $inc: { clicks: 1 },
      $set: { lastClicked: new Date() },
    },
    { returnDocument: 'after' }
  )

  if (!link) {
    notFound()
  }
  console.log('link',link)

  redirect(link.originalUrl)
}
