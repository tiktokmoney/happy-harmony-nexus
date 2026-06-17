import * as React from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { createClient } from '@supabase/supabase-js'
import { render } from '@react-email/components'
import { z } from 'zod'
import { TEMPLATES } from '@/lib/email-templates/registry'

const SITE_NAME = 'S&M Enterprises'
const SENDER_DOMAIN = 'notify.sandmenterprises.net'
const FROM_DOMAIN = 'sandmenterprises.net'
const OWNER_RECIPIENTS = [
  'sandmenterprises1@gmail.com',
  'knudsenriley979@gmail.com',
]

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  method: z.enum(['text', 'call', 'email']),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  email: z.string().trim().email().max(255).optional().or(z.literal('')),
  service: z.string().trim().max(200).optional().or(z.literal('')),
  message: z.string().trim().max(2000).optional().or(z.literal('')),
  consentSms: z.boolean().optional(),
  consentCall: z.boolean().optional(),
})

function genToken() {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const Route = createFileRoute('/api/public/contact-submit')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const supabaseUrl = process.env.SUPABASE_URL
        const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
        if (!supabaseUrl || !serviceKey) {
          return Response.json({ error: 'Server misconfigured' }, { status: 500 })
        }

        let body: unknown
        try {
          body = await request.json()
        } catch {
          return Response.json({ error: 'Invalid JSON' }, { status: 400 })
        }

        const parsed = schema.safeParse(body)
        if (!parsed.success) {
          return Response.json(
            { error: 'Invalid input', issues: parsed.error.issues },
            { status: 400 },
          )
        }
        const data = parsed.data

        // Cross-field requirement: text/call needs phone; email needs email
        if ((data.method === 'text' || data.method === 'call') && !data.phone) {
          return Response.json({ error: 'Phone is required' }, { status: 400 })
        }
        if (data.method === 'email' && !data.email) {
          return Response.json({ error: 'Email is required' }, { status: 400 })
        }

        const supabase = createClient(supabaseUrl, serviceKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        })

        // 1) Persist the submission so nothing is ever lost
        const submittedAtIso = new Date().toISOString()
        const userAgent = request.headers.get('user-agent') ?? null
        const { error: insertError } = await supabase
          .from('contact_submissions')
          .insert({
            name: data.name,
            method: data.method,
            phone: data.phone || null,
            email: data.email || null,
            service: data.service || null,
            message: data.message || null,
            consent_sms: !!data.consentSms,
            consent_call: !!data.consentCall,
            user_agent: userAgent,
          })
        if (insertError) {
          console.error('Failed to save contact submission', insertError)
          return Response.json({ error: 'Failed to save submission' }, { status: 500 })
        }

        // 2) Render the email once
        const tpl = TEMPLATES['contact-notification']
        const templateData = {
          name: data.name,
          method: data.method,
          phone: data.phone || undefined,
          email: data.email || undefined,
          service: data.service || undefined,
          message: data.message || undefined,
          submittedAt: submittedAtIso,
        }
        const element = React.createElement(tpl.component, templateData)
        const html = await render(element)
        const text = await render(element, { plainText: true })
        const subject =
          typeof tpl.subject === 'function' ? tpl.subject(templateData) : tpl.subject

        // 3) Enqueue an email for each owner
        const results: Array<{ recipient: string; ok: boolean }> = []
        for (const recipient of OWNER_RECIPIENTS) {
          const normalized = recipient.toLowerCase()
          const messageId = crypto.randomUUID()

          // Suppression check
          const { data: suppressed } = await supabase
            .from('suppressed_emails')
            .select('id')
            .eq('email', normalized)
            .maybeSingle()
          if (suppressed) {
            await supabase.from('email_send_log').insert({
              message_id: messageId,
              template_name: 'contact-notification',
              recipient_email: recipient,
              status: 'suppressed',
            })
            results.push({ recipient, ok: false })
            continue
          }

          // Ensure an unsubscribe token exists
          let unsubscribeToken: string
          const { data: existing } = await supabase
            .from('email_unsubscribe_tokens')
            .select('token, used_at')
            .eq('email', normalized)
            .maybeSingle()
          if (existing && !existing.used_at) {
            unsubscribeToken = existing.token
          } else {
            unsubscribeToken = genToken()
            await supabase
              .from('email_unsubscribe_tokens')
              .upsert(
                { token: unsubscribeToken, email: normalized },
                { onConflict: 'email', ignoreDuplicates: true },
              )
            const { data: stored } = await supabase
              .from('email_unsubscribe_tokens')
              .select('token')
              .eq('email', normalized)
              .maybeSingle()
            if (stored) unsubscribeToken = stored.token
          }

          await supabase.from('email_send_log').insert({
            message_id: messageId,
            template_name: 'contact-notification',
            recipient_email: recipient,
            status: 'pending',
          })

          const { error: enqueueError } = await supabase.rpc('enqueue_email', {
            queue_name: 'transactional_emails',
            payload: {
              message_id: messageId,
              to: recipient,
              from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
              sender_domain: SENDER_DOMAIN,
              subject,
              html,
              text,
              purpose: 'transactional',
              label: 'contact-notification',
              idempotency_key: messageId,
              unsubscribe_token: unsubscribeToken,
              queued_at: new Date().toISOString(),
            },
          })
          if (enqueueError) {
            console.error('Enqueue failed', enqueueError)
            await supabase.from('email_send_log').insert({
              message_id: messageId,
              template_name: 'contact-notification',
              recipient_email: recipient,
              status: 'failed',
              error_message: 'Failed to enqueue email',
            })
            results.push({ recipient, ok: false })
            continue
          }
          results.push({ recipient, ok: true })
        }

        return Response.json({ success: true, results })
      },
    },
  },
})