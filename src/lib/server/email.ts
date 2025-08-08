import nodemailer from 'nodemailer';
import { env } from '$env/dynamic/private';

export type TransporterResult = {
  transporter: nodemailer.Transporter;
  usesEthereal: boolean;
};

export async function getEmailTransporter(): Promise<TransporterResult> {
  // If SMTP creds are provided, use them
  if (env.SMTP_HOST) {
    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT || 587),
      secure: false,
      auth: env.SMTP_USER && env.SMTP_PASS ? {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS
      } : undefined
    });
    return { transporter, usesEthereal: false };
  }

  // Gmail App Password fallback (EMAIL_ID + APP_PASSWORD)
  if (env.EMAIL_ID && env.APP_PASSWORD) {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: env.EMAIL_ID,
        pass: env.APP_PASSWORD
      }
    });
    return { transporter, usesEthereal: false };
  }

  // Fallback to Ethereal for development/testing
  try {
    const testAccount = await nodemailer.createTestAccount();
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    return { transporter, usesEthereal: true };
  } catch (err) {
    console.warn('Email: Ethereal fallback unavailable. Will log verification link instead.', err);
    const transporter = nodemailer.createTransport({ jsonTransport: true });
    return { transporter, usesEthereal: true };
  }
}

export async function sendVerificationEmail(params: {
  to: string;
  rawToken: string;
  baseUrl?: string;
}) {
  const { to, rawToken } = params;
  const baseUrl = params.baseUrl || env.PUBLIC_BASE_URL || 'http://localhost:5173';
  const verifyUrl = `${baseUrl}/verify-email?token=${encodeURIComponent(rawToken)}&email=${encodeURIComponent(to)}`;

  const { transporter, usesEthereal } = await getEmailTransporter();
  let info: nodemailer.SentMessageInfo;
  try {
    info = await transporter.sendMail({
      from: env.MAIL_FROM || env.EMAIL_ID || 'no-reply@authapp.local',
      to,
      subject: 'Verify your email for Auth App',
      text: `Welcome to Auth App!\n\nVerify your email:\n${verifyUrl}\n\nThis link expires in 24 hours.`,
      html: `<p>Welcome to <b>Auth App</b>!</p><p>Verify your email: <a href="${verifyUrl}">Click to verify</a></p><p>This link expires in 24 hours.</p>`
    });
  } catch (err) {
    console.error('Email send failed. DEV fallback link:', verifyUrl, err);
    return { messageId: 'dev-fallback', previewUrl: verifyUrl };
  }

  let previewUrl: string | undefined;
  if (usesEthereal) {
    // This URL opens the message in Ethereal web UI
    previewUrl = nodemailer.getTestMessageUrl(info) || undefined;
    if (previewUrl) console.log('Ethereal preview URL:', previewUrl);
  }

  return { messageId: info.messageId, previewUrl };
}


