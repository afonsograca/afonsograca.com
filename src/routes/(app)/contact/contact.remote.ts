import { form, } from '$app/server'
import { env, } from '$env/dynamic/private'
import { sendMessageSchema, } from '$lib/schemas/contact.ts'
import { Resend, } from 'resend'

export const sendMessage = form(sendMessageSchema, async (data,) => {
  try {
    await sendEmail(data.name, data.email, data.message,)

    return {
      success: true,
    }
  } catch (error: unknown) {
    console.error('>>> Failed to send email with error:', error,)
    return {
      success: false,
      error: 'Failed to send message with: ' + (error instanceof Error ? error.message : 'Unknown error'),
    }
  }
},)

const escapeHtml = (str: string,) =>
  str
    .replace(/&/g, '&amp;',)
    .replace(/</g, '&lt;',)
    .replace(/>/g, '&gt;',)
    .replace(/"/g, '&quot;',)
    .replace(/'/g, '&#039;',)
    .replace(/\n/g, '<br/>',)

const sendEmail = async (name: string, email: string, message: string,) => {
  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.RESEND_TO_ALIAS) {
    throw new Error('Missing required environment variables',)
  }

  const resend = new Resend(env.RESEND_API_KEY,)

  const result = await resend.emails.send({
    from: `afonsograca.com <${env.RESEND_FROM_EMAIL}>`,
    to: env.RESEND_TO_ALIAS,
    replyTo: email,
    subject: 'New message from afonsograca.com',
    html: `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message,)}</p>
  `,
  },)
  if (result.error) {
    throw result.error
  }
}
