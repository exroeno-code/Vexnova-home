import { useEffect, useState } from 'react'
import { UserRound } from 'lucide-react'
import type { User } from '@supabase/supabase-js'
import { LovableMark } from '@lovable.dev/cloud-auth-js/react'
import { supabase } from '@/integrations/supabase/client'
import { lovable } from '@/integrations/lovable'
import { Button } from './ui/button'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { AccountProfile } from './AccountProfile'
import { useQueryClient } from '@tanstack/react-query'

type AccountProps = { initiallyOpen?: boolean }

export function Account({ initiallyOpen = false }: AccountProps) {
  const queryClient = useQueryClient()
  const [isOpen, setIsOpen] = useState(initiallyOpen)
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)
  const [mode, setMode] = useState<'signin' | 'register' | 'forgot'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    let active = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) { setUser(session?.user ?? null); setReady(true); setPassword(''); if (!session) queryClient.removeQueries({ queryKey: ['profile'] }) }
    })
    supabase.auth.getUser().then(({ data }) => {
      if (active) { setUser(data.user); setReady(true) }
    })
    return () => { active = false; subscription.unsubscribe() }
  }, [queryClient])

  function switchMode(next: typeof mode) {
    setMode(next); setError(''); setNotice(''); setPassword('')
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setError(''); setNotice('')
    try {
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` })
        if (error) throw error
        setNotice('If an account matches this email, you’ll receive a password reset link.')
      } else if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } })
        if (error) throw error
        setPassword('')
        setNotice(data.session ? 'Your account is ready.' : 'Check your email to confirm your account before signing in.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) throw error
        setPassword('')
      }
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to continue. Please try again.') }
    finally { setBusy(false) }
  }

  async function social(provider: 'google' | 'lovable') {
    setBusy(true); setError(''); setNotice('')
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin })
      if (result.error) throw result.error
    } catch (err) { setError(err instanceof Error ? err.message : 'Sign-in is unavailable. Please try again.') }
    finally { setBusy(false) }
  }

  async function signOut() {
    setBusy(true); setError('')
    const { error } = await supabase.auth.signOut()
    if (error) setError('Unable to sign out. Please try again.')
    else { setUser(null); setNotice(''); setPassword('') }
    setBusy(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button type="button" aria-label="Account" className="glass-effect account-trigger">
          <UserRound className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="z-[130] w-80 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl p-5">
        <h2 className="font-bold text-lg mb-2">{user ? 'Your account' : mode === 'register' ? 'Create an account' : mode === 'forgot' ? 'Reset your password' : 'Sign in to VEXNOVA LABS'}</h2>
        {!ready ? <p className="text-muted-foreground text-sm">Checking your account…</p> : user ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground break-words">Signed in as {user.email}</p>
            <AccountProfile key={user.id} userId={user.id} />
            <p className="text-sm text-muted-foreground">Service enquiries continue on WhatsApp. No account is needed.</p>
            <Button onClick={signOut} disabled={busy} variant="outline" className="w-full">Sign out</Button>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">{mode === 'forgot' ? 'Enter your email to request a reset link.' : 'Create an account or sign in. No account is needed for WhatsApp enquiries.'}</p>
            <form onSubmit={submit} className="space-y-3">
              <div>
                <label htmlFor="account-email" className="text-sm font-medium">Email address</label>
                <input id="account-email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground" />
              </div>
              {mode !== 'forgot' && <div>
                <label htmlFor="account-password" className="text-sm font-medium">Password</label>
                <input id="account-password" type="password" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} required minLength={mode === 'register' ? 8 : undefined} value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground" />
                {mode === 'register' && <p className="text-xs text-muted-foreground mt-1">Use at least 8 characters.</p>}
              </div>}
              <Button type="submit" disabled={busy} className="w-full">{busy ? 'Please wait…' : mode === 'register' ? 'Create account' : mode === 'forgot' ? 'Send reset link' : 'Sign in'}</Button>
            </form>
            <div className="flex flex-wrap gap-3 my-4 text-sm">
              <button type="button" disabled={busy} onClick={() => switchMode(mode === 'signin' ? 'register' : 'signin')} className="underline underline-offset-4">{mode === 'signin' ? 'Register' : 'Back to sign in'}</button>
              {mode === 'signin' && <button type="button" disabled={busy} onClick={() => switchMode('forgot')} className="underline underline-offset-4">Forgot password?</button>}
            </div>
            {mode !== 'forgot' && <div className="space-y-2">
              <Button type="button" variant="outline" disabled={busy} onClick={() => social('google')} className="w-full gap-2.5 px-3 text-sm font-medium google-account-button">
                <svg aria-hidden="true" className="w-[18px] h-[18px]" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
                Continue with Google
              </Button>
              <Button type="button" variant="outline" disabled={busy} onClick={() => social('lovable')} className="w-full gap-2.5 text-sm font-medium"><LovableMark className="w-[18px] h-[18px]" />Continue with Lovable</Button>
            </div>}
          </>
        )}
        {error && <p role="alert" className="text-sm text-destructive mt-3">{error}</p>}
        {notice && <p role="status" className="text-sm text-muted-foreground mt-3">{notice}</p>}
      </PopoverContent>
    </Popover>
  )
}
