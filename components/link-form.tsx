'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { isValidUrl, isValidCode } from '@/lib/validation'

interface LinkFormProps {
  onSuccess: () => void
}

export function LinkForm({ onSuccess }: LinkFormProps) {
  const [url, setUrl] = useState('')
  const [customCode, setCustomCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!url) {
      setError('URL is required')
      return
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL (e.g., https://example.com)')
      return
    }

    if (customCode && !isValidCode(customCode)) {
      setError('Code must be 6-8 alphanumeric characters')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalUrl: url,
          customCode: customCode || undefined,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(`Link created: ${data.code}`)
        setUrl('')
        setCustomCode('')
        setTimeout(() => {
          setSuccess('')
          onSuccess()
        }, 1500)
      } else if (res.status === 409) {
        setError('This code already exists. Try another one.')
      } else {
        setError(data.error || 'Failed to create link')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          URL to shorten
        </label>
        <Input
          type="url"
          placeholder="https://example.com/very/long/url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Custom code (optional, 6-8 characters)
        </label>
        <Input
          type="text"
          placeholder="docs"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value.toUpperCase())}
          disabled={loading}
          className="w-full"
          maxLength={8}
        />
      </div>

      {error && (
        <Alert className="border-destructive bg-destructive/10">
          <AlertDescription className="text-destructive">{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-500 bg-green-500/10">
          <AlertDescription className="text-green-700 dark:text-green-400">{success}</AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {loading ? 'Creating...' : 'Create Link'}
      </Button>
    </form>
  )
}
