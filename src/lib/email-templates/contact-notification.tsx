import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  name?: string
  method?: string
  phone?: string
  email?: string
  service?: string
  message?: string
  submittedAt?: string
}

const Email = ({
  name = 'Unknown',
  method = 'text',
  phone,
  email,
  service,
  message,
  submittedAt,
}: Props) => {
  const contactLine =
    method === 'email'
      ? email || '—'
      : phone || '—'
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>{`New request from ${name} (${method})`}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>New contact request</Heading>
          <Text style={muted}>S&amp;M Enterprises — sandmenterprises.net</Text>

          <Section style={card}>
            <Row label="Name" value={name} />
            <Row label="Preferred contact" value={method} />
            <Row label={method === 'email' ? 'Email' : 'Phone'} value={contactLine} />
            {service ? <Row label="Service" value={service} /> : null}
            {submittedAt ? <Row label="Submitted" value={submittedAt} /> : null}
          </Section>

          {message ? (
            <>
              <Heading as="h2" style={h2}>Notes</Heading>
              <Text style={messageStyle}>{message}</Text>
            </>
          ) : null}

          <Hr style={hr} />
          <Text style={footer}>
            Reply directly to the customer using the contact info above.
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

const Row = ({ label, value }: { label: string; value: string }) => (
  <Text style={rowStyle}>
    <span style={rowLabel}>{label}: </span>
    <span style={rowValue}>{value}</span>
  </Text>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `New contact request — ${data?.name ?? 'Website'}`,
  displayName: 'Contact form notification',
  previewData: {
    name: 'Jane Doe',
    method: 'text',
    phone: '(678) 592-2039',
    service: 'Mobile detail — SUV',
    message: 'Looking to book this weekend if possible.',
    submittedAt: new Date().toISOString(),
  },
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
}
const container = { padding: '32px 24px', maxWidth: '560px', margin: '0 auto' }
const h1 = { fontSize: '22px', fontWeight: 600, color: '#111', margin: '0 0 4px' }
const h2 = { fontSize: '14px', fontWeight: 600, color: '#111', margin: '24px 0 8px', textTransform: 'uppercase' as const, letterSpacing: '0.08em' }
const muted = { fontSize: '12px', color: '#6b7280', margin: '0 0 24px' }
const card = { backgroundColor: '#f7f7f5', border: '1px solid #e5e5e0', borderRadius: '6px', padding: '16px 20px' }
const rowStyle = { fontSize: '14px', color: '#111', margin: '6px 0', lineHeight: '1.5' }
const rowLabel = { color: '#6b7280', fontSize: '12px', textTransform: 'uppercase' as const, letterSpacing: '0.06em', marginRight: '6px' }
const rowValue = { color: '#111', fontWeight: 500 }
const messageStyle = { fontSize: '14px', color: '#111', lineHeight: '1.6', whiteSpace: 'pre-wrap' as const, backgroundColor: '#f7f7f5', border: '1px solid #e5e5e0', borderRadius: '6px', padding: '12px 16px' }
const hr = { borderColor: '#e5e5e0', margin: '32px 0 16px' }
const footer = { fontSize: '12px', color: '#6b7280', margin: 0 }