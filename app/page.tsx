import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { type Claim } from '@/lib/types'

const statusColor: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  submitted: 'bg-blue-100 text-blue-800',
  approved: 'bg-green-100 text-green-800',
  denied: 'bg-red-100 text-red-800',
  appealed: 'bg-purple-100 text-purple-800',
}

export default async function ClaimsDashboard() {
  const supabase = await createClient()
  const { data: claims, error } = await supabase
    .from('claims')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">ClaimClear</h1>
          <Link href="/claims/new">
            <Button>+ New Claim</Button>
          </Link>
        </div>

        {error && (
          <p className="text-sm text-red-500 mb-4">Failed to load claims.</p>
        )}

        {!claims || claims.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-zinc-500">
              No claims yet. Add your first one.
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {claims.map((claim: Claim) => (
              <Link key={claim.id} href={`/claims/${claim.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-medium">
                        {claim.provider_name}
                      </CardTitle>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${statusColor[claim.status] ?? 'bg-zinc-100 text-zinc-600'}`}
                      >
                        {claim.status}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-zinc-500">
                    Date of service: {new Date(claim.date_of_service).toLocaleDateString()}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
