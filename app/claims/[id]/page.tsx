import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AddDocumentForm } from './add-document-form'
import { type Claim, type Document } from '@/lib/types'

export default async function ClaimDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: claim } = await supabase
    .from('claims')
    .select('*, documents(*)')
    .eq('id', id)
    .single()

  if (!claim) notFound()

  const documents: Document[] = claim.documents ?? []

  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-800 mb-4 inline-block">
          ← All Claims
        </Link>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{claim.provider_name}</CardTitle>
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-zinc-100 text-zinc-600 capitalize">
                {claim.status}
              </span>
            </div>
          </CardHeader>
          <CardContent className="text-sm text-zinc-600 flex flex-col gap-1">
            <p>Date of service: {new Date(claim.date_of_service).toLocaleDateString()}</p>
            <p>Filed: {new Date(claim.created_at).toLocaleDateString()}</p>
          </CardContent>
        </Card>

        <h2 className="text-base font-semibold mb-3">Documents</h2>

        {documents.length === 0 ? (
          <p className="text-sm text-zinc-400 mb-4">No documents attached yet.</p>
        ) : (
          <div className="flex flex-col gap-2 mb-6">
            {documents.map((doc) => (
              <Card key={doc.id}>
                <CardContent className="py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{doc.doc_type}</p>
                    {doc.notes && <p className="text-xs text-zinc-500">{doc.notes}</p>}
                  </div>
                  {doc.amount != null && (
                    <span className="text-sm font-semibold text-zinc-800">
                      ${doc.amount.toFixed(2)}
                    </span>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <AddDocumentForm claimId={id} />
      </div>
    </div>
  )
}
