import { createFileRoute, useSearch } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

type State =
  | { kind: 'loading' }
  | { kind: 'ready' }
  | { kind: 'already' }
  | { kind: 'invalid' }
  | { kind: 'submitting' }
  | { kind: 'success' }
  | { kind: 'error'; message: string }

export const Route = createFileRoute('/unsubscribe')({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === 'string' ? search.token : '',
  }),
  component: UnsubscribePage,
  head: () => ({ meta: [{ title: 'Unsubscribe — S&M Enterprises' }] }),
})

function UnsubscribePage() {
  const { token } = useSearch({ from: '/unsubscribe' })
  const [state, setState] = useState<State>({ kind: 'loading' })

  useEffect(() => {
    if (!token) {
      setState({ kind: 'invalid' })
      return
    }
    fetch(`/email/unsubscribe?token=${encodeURIComponent(token)}`)
      .then(async (r) => {
        const json = await r.json().catch(() => ({}))
        if (!r.ok) return setState({ kind: 'invalid' })
        if (json.valid) return setState({ kind: 'ready' })
        if (json.reason === 'already_unsubscribed')
          return setState({ kind: 'already' })
        setState({ kind: 'invalid' })
      })
      .catch(() => setState({ kind: 'invalid' }))
  }, [token])

  const onConfirm = async () => {
    setState({ kind: 'submitting' })
    try {
      const res = await fetch('/email/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok && json.success) setState({ kind: 'success' })
      else if (json.reason === 'already_unsubscribed')
        setState({ kind: 'already' })
      else setState({ kind: 'error', message: json.error || 'Failed' })
    } catch (e: any) {
      setState({ kind: 'error', message: e?.message || 'Network error' })
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-sm border border-foreground/10 bg-foreground/[0.02] p-8 text-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          S&amp;M Enterprises
        </div>
        <h1
          className="mt-2 text-2xl text-foreground"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Unsubscribe
        </h1>
        <div className="mt-6 text-sm text-muted-foreground">
          {state.kind === 'loading' && 'Checking your link…'}
          {state.kind === 'invalid' && 'This unsubscribe link is invalid or expired.'}
          {state.kind === 'already' && 'You have already been unsubscribed.'}
          {state.kind === 'success' && 'You have been unsubscribed. You will no longer receive these emails.'}
          {state.kind === 'error' && state.message}
          {(state.kind === 'ready' || state.kind === 'submitting') && (
            <>
              <p>Click below to confirm you want to stop receiving these emails.</p>
              <button
                type="button"
                disabled={state.kind === 'submitting'}
                onClick={onConfirm}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
              >
                {state.kind === 'submitting' ? 'Working…' : 'Confirm unsubscribe'}
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  )
}