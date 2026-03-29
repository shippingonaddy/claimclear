'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function AddDocumentForm({ claimId }: { claimId: string }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    const amountRaw = form.get('amount') as string

    const { error: insertError } = await supabase.from('documents').insert({
      claim_id: claimId,
      doc_type: form.get('doc_type') as string,
      amount: amountRaw ? parseFloat(amountRaw) : null,
      notes: (form.get('notes') as string) || null,
    })

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
      return
    }

    ;(e.target as HTMLFormElement).reset()
    router.refresh()
    setLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-semibold">Add Document</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="doc_type">Document Type</Label>
            <Input id="doc_type" name="doc_type" placeholder="e.g. EOB, Invoice, Referral" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="amount">Amount (optional)</Label>
            <Input id="amount" name="amount" type="number" step="0.01" placeholder="0.00" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Input id="notes" name="notes" placeholder="Any relevant notes" />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add Document'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
