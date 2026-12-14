import { useEffect, useState } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { Button } from './ui/button'

export function ResetPassword() {
  const [allowed, setAllowed] = useState(false)
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    const recoveryLink = new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery'
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || (recoveryLink && session)) setAllowed(true)
    })
    if (recoveryLink) supabase.auth.getUser().then(({ data }) => { if (data.user) setAllowed(true) })
    return () => subscription.unsubscribe()
  }, [])
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setError('')
    const { error } = await supabase.auth.updateUser({ password })
    if (error) setError(error.message)
    else { setNotice('Your password has been updated.'); setPassword(''); setAllowed(false) }
    setBusy(false)
  }
  return <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
    <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 space-y-5">
      <p className="font-bold">VEXNOVA LABS</p>
      <h1 className="text-2xl font-bold">Set a new password</h1>
      {allowed ? <form onSubmit={submit} className="space-y-4">
        <label htmlFor="new-password" className="block text-sm font-medium">New password</label>
        <input id="new-password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border border-input rounded-md bg-background p-3" />
        <p className="text-sm text-muted-foreground">Use at least 8 characters.</p>
        <Button type="submit" className="w-full" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</Button>
      </form> : <p className="text-muted-foreground">{notice || 'Open the password reset link from your email. If it has expired, request a new link from the account icon.'}</p>}
      {error && <p role="alert" className="text-destructive text-sm">{error}</p>}
      <a href="/" className="inline-block underline underline-offset-4">Return to VEXNOVA LABS</a>
    </div>
  </main>
}
