export type ClaimStatus = 'pending' | 'submitted' | 'approved' | 'denied' | 'appealed'

export interface Claim {
  id: string
  user_id: string
  provider_name: string
  date_of_service: string
  status: ClaimStatus
  created_at: string
  documents?: Document[]
}

export interface Document {
  id: string
  claim_id: string
  doc_type: string
  amount: number | null
  notes: string | null
  created_at: string
}
