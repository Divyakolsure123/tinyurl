'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { Link as LinkType } from '@/lib/types'

interface LinkTableProps {
  links: LinkType[]
  onDelete: (code: string) => void
}

export function LinkTable({ links, onDelete }: LinkTableProps) {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (code: string) => {
    const url = `${window.location.origin}/${code}`
    navigator.clipboard.writeText(url)
    setCopied(code)
    setTimeout(() => setCopied(null), 2000)
  }

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'Never'
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Original URL</TableHead>
                <TableHead className="text-right">Clicks</TableHead>
                <TableHead>Last Clicked</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {links.map((link) => (
                <TableRow key={link.code}>
                  <TableCell className="font-mono font-semibold text-primary">
                    {link.code}
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs truncate text-muted-foreground">
                      {link.originalUrl}
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    {link.clicks}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(link.lastClicked)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(link.code)}
                        className="text-xs"
                      >
                        {copied === link.code ? 'Copied!' : 'Copy'}
                      </Button>
                      <Link href={`/code/${link.code}`}>
                        <Button variant="outline" size="sm" className="text-xs">
                          Stats
                        </Button>
                      </Link>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(link.code)}
                        className="text-xs"
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
