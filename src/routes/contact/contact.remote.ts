import { form, } from '$app/server'
import { RESEND_API_KEY, RESEND_FROM_EMAIL, RESEND_TO_ALIAS, } from '$env/static/private'
import { Resend, } from 'resend'
import { sendMessageSchema, } from './+page.svelte'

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
    .replace(/\n/g, '<br>',)

const sendEmail = async (name: string, email: string, message: string,) => {
  const resend = new Resend(RESEND_API_KEY,)

  const result = await resend.emails.send({
    from: `afonsograca.com <${RESEND_FROM_EMAIL}>`,
    to: RESEND_TO_ALIAS,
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
