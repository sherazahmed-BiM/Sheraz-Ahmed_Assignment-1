import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';
import { getEmailTransporter } from '$lib/server/email';

export const POST: RequestHandler = async ({ request }) => {
  if (process.env.NODE_ENV === 'production') {
    return json({ error: 'Not available in production' }, { status: 404 });
  }

  try {
    const { to, subject, text } = await request.json().catch(() => ({}));
    if (!to || typeof to !== 'string' || !to.includes('@')) {
      return json({ error: 'Provide a valid "to" email in JSON body' }, { status: 400 });
    }

    const { transporter } = await getEmailTransporter();
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.EMAIL_ID || 'no-reply@authapp.local',
      to,
      subject: subject || 'Auth App Test Email',
      text: text || 'This is a test email from Auth App.'
    });

    return json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error('Send test email failed:', error);
    return json({ error: 'Failed to send email. Check server logs.' }, { status: 500 });
  }
};


