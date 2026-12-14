import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/integrations/supabase/client'
import { Button } from './ui/button'

export function AccountProfile({ userId }: { userId: string }) {
  const queryClient = useQueryClient()
  const [draft, setDraft] = useState<string | null>(null)
  const profile = useQuery({
    queryKey: ['profile', userId],
    queryFn: async () => {
      const { data, error } = await supabase.from('profiles').select('display_name').eq('user_id', userId).maybeSingle()
      if (error) throw error
      return data
    },
  })
  const save = useMutation({
    mutationFn: async (displayName: string) => {
      const { data, error } = await supabase.from('profiles').upsert({ user_id: userId, display_name: displayName.trim() }).select('display_name').single()
      if (error) throw error
      return data
    },
    onSuccess: data => {
      queryClient.setQueryData(['profile', userId], data)
      setDraft(null)
    },
  })

  if (profile.isPending) return <p role="status" className="text-sm text-muted-foreground">Loading your profile…</p>
  if (profile.isError) return <div className="space-y-2"><p role="alert" className="text-sm text-destructive">Unable to load your profile.</p><Button variant="outline" onClick={() => profile.refetch()}>Try again</Button></div>

  return (
    <form className="space-y-3" onSubmit={event => { event.preventDefault(); save.mutate(draft ?? profile.data?.display_name ?? '') }}>
      <div>
        <label htmlFor="profile-display-name" className="text-sm font-medium">Display name</label>
        <input id="profile-display-name" autoComplete="nickname" maxLength={80} disabled={save.isPending} value={draft ?? profile.data?.display_name ?? ''} onChange={event => { setDraft(event.target.value); save.reset() }} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground" />
        <p className="mt-1 text-xs text-muted-foreground">Optional. Your profile is private to your account.</p>
      </div>
      <Button type="submit" disabled={save.isPending} className="w-full">{save.isPending ? 'Saving…' : 'Save profile'}</Button>
      {save.isSuccess && <p role="status" className="text-sm text-muted-foreground">Profile saved.</p>}
      {save.isError && <p role="alert" className="text-sm text-destructive">Unable to save your profile. Please try again.</p>}
    </form>
  )
}