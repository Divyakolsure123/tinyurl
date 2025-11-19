'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { LinkForm } from './link-form'
import { LinkTable } from './link-table'
import { Link as LinkType } from '@/lib/types'

export function Dashboard() {
  const [links, setLinks] = useState<LinkType[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchLinks()
  }, [])

  const fetchLinks = async () => {
    try {
      const res = await fetch('/api/links')
      if (res.ok) {
        const data = await res.json()
        setLinks(data)
      }
    } catch (error) {
      console.error('Error fetching links:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLinkAdded = () => {
    setShowForm(false)
    fetchLinks()
  }

  const handleDeleteLink = async (code: string) => {
    try {
      const res = await fetch(`/api/links/${code}`, { method: 'DELETE' })
      if (res.ok) {
        setLinks(links.filter(link => link.code !== code))
      }
    } catch (error) {
      console.error('Error deleting link:', error)
    }
  }

  const filteredLinks = links.filter(
    link =>
      link.code.toLowerCase().includes(search.toLowerCase()) ||
      link.originalUrl.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">TinyLink</h1>
          <p className="mt-2 text-muted-foreground">Shorten your URLs and track clicks</p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Input
            placeholder="Search by code or URL..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="md:max-w-xs"
          />
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {showForm ? 'Cancel' : '+ New Link'}
          </Button>
        </div>

        {showForm && (
          <Card className="mb-8">
            <CardContent className="pt-6">
              <LinkForm onSuccess={handleLinkAdded} />
            </CardContent>
          </Card>
        )}

        {loading ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">Loading links...</p>
            </CardContent>
          </Card>
        ) : filteredLinks.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <p className="text-center text-muted-foreground">
                {search ? 'No links found matching your search.' : 'No links yet. Create your first one!'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <LinkTable links={filteredLinks} onDelete={handleDeleteLink} />
        )}
      </div>
    </main>
  )
}
