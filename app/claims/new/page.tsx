'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function NewClaimPage() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('Not authenticated.')
      setLoading(false)
      return
    }

    const { data, error: insertError } = await supabase
      .from('claims')
      .insert({
        user_id: user.id,
        provider_name: form.get('provider_name') as string,
        date_of_service: form.get('date_of_service') as string,
        status: 'pending',
      })
      .select()
      .single()

    if (insertError || !data) {
      setError(insertError?.message ?? 'Failed to create claim.')
      setLoading(false)
      return
    }

    router.push(`/claims/${data.id}`)
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="max-w-lg mx-auto">
        <button
          onClick={() => router.push('/')}
          className="text-sm text-zinc-500 hover:text-zinc-800 mb-4 inline-block"
        >
          ← Back
        </button>
        <Card>
          <CardHeader>
            <CardTitle>New Claim</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="provider_name">Provider Name</Label>
                <Input
                  id="provider_name"
                  name="provider_name"
                  placeholder="e.g. Memorial Hospital"
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="date_of_service">Date of Service</Label>
                <Input
                  id="date_of_service"
                  name="date_of_service"
                  type="date"
                  required
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Create Claim'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
