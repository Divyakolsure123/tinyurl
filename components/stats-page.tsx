'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft } from 'lucide-react'

interface StatsPageProps {
  code: string
}

export function StatsPage({ code }: StatsPageProps) {
  const [link, setLink] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchStats()
  }, [code])

  const fetchStats = async () => {
    try {
      const res = await fetch(`/api/links/${code}`)
      if (res.ok) {
        const data = await res.json()
        setLink(data)
      } else if (res.status === 404) {
        setError('Link not found')
      } else {
        setError('Failed to load link details')
      }
    } catch (err) {
      setError('An error occurred')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    const url = `${window.location.origin}/${code}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'Never'
    const date = new Date(dateString)
    return date.toLocaleString()
  }

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-2xl">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        {loading ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">Loading...</p>
            </CardContent>
          </Card>
        ) : error ? (
          <Card>
            <CardContent className="py-12">
              <Alert className="border-destructive bg-destructive/10">
                <AlertDescription className="text-destructive">{error}</AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        ) : link ? (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Link Statistics</span>
                  <span className="text-2xl font-bold text-primary">{link.code}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Short URL</p>
                  <div className="mt-1 flex items-center gap-2">
                    <code className="flex-1 rounded bg-muted p-2 font-mono text-sm">
                      {`${window.location.origin}/${link.code}`}
                    </code>
                    <Button
                      onClick={copyToClipboard}
                      variant="outline"
                      size="sm"
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground">Original URL</p>
                  <p className="mt-1 break-all text-foreground">
                    <a
                      href={link.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {link.originalUrl}
                    </a>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm font-medium text-muted-foreground">Total Clicks</p>
                    <p className="mt-1 text-2xl font-bold text-primary">{link.clicks}</p>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm font-medium text-muted-foreground">Created</p>
                    <p className="mt-1 text-sm text-foreground">{formatDate(link.createdAt)}</p>
                  </div>
                </div>

                <div className="rounded-lg bg-muted p-4">
                  <p className="text-sm font-medium text-muted-foreground">Last Clicked</p>
                  <p className="mt-1 text-sm text-foreground">{formatDate(link.lastClicked)}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}
      </div>
    </main>
  )
}
