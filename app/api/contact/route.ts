import { NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(5000),
}).strict()

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Please check the form fields and try again.' }, { status: 400 })

  const endpoint = process.env.CONTACT_API_URL
  if (!endpoint) {
    return NextResponse.json({ error: 'The contact form is not connected yet. Please email me directly.' }, { status: 503 })
  }

  let destination: URL
  try {
    destination = new URL(endpoint)
  } catch {
    return NextResponse.json({ error: 'The contact service is not configured correctly. Please email me directly.' }, { status: 503 })
  }
  if (destination.protocol !== 'https:' && destination.hostname !== 'localhost') {
    return NextResponse.json({ error: 'The contact service is not configured correctly. Please email me directly.' }, { status: 503 })
  }

  try {
    const upstream = await fetch(destination, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
      signal: AbortSignal.timeout(10_000),
      cache: 'no-store',
    })
    if (!upstream.ok) return NextResponse.json({ error: 'The message could not be delivered. Please email me directly.' }, { status: 502 })
    return NextResponse.json({ ok: true }, { status: 200 })
  } catch {
    return NextResponse.json({ error: 'The message could not be delivered. Please email me directly.' }, { status: 502 })
  }
}
