/* Backend boundary. Every call the frontend makes to the server lives here.
   Set VITE_API_URL in .env (see .env.example) once the backend is running.
   Until then, calls resolve locally so the UI still works. */
import type { ContactPayload } from '../types/content'

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '')

export type SubmitResult = { ok: true; demo: boolean } | { ok: false; error: string }

/** POST /contact  body: ContactPayload  → 2xx on success. A filled honeypot is dropped silently. */
export async function submitContact(payload: ContactPayload): Promise<SubmitResult> {
  if (payload.website) return { ok: true, demo: true }
  if (!API_URL) return { ok: true, demo: true }
  try {
    const res = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) return { ok: false, error: `Server replied ${res.status}. Please try again or email us.` }
    return { ok: true, demo: false }
  } catch {
    return { ok: false, error: 'Could not reach the server. Please try again or email us.' }
  }
}
