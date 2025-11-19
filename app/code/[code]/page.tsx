import { StatsPage } from '@/components/stats-page'

interface CodePageProps {
  params: {
    code: string
  }
}

export default async function CodePage({ params }: CodePageProps) {
  const { code } = await Promise.resolve(params)

  return <StatsPage code={code} />
}
