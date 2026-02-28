import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const FROM = process.env.SMTP_FROM || 'The Placement Hub <noreply@theplacementhub.pk>';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export async function sendVerificationEmail(email: string, name: string, token: string) {
  const link = `${SITE_URL}/auth/verify-email?token=${token}`;
  await transporter.sendMail({
    from: FROM, to: email,
    subject: 'Verify Your Email — The Placement Hub',
    html: emailTemplate(`Hi ${name}, please verify your email`, `
      <p>Thank you for registering with <strong>The Placement Hub</strong>. Click the button below to verify your email address and activate your account.</p>
      <a href="${link}" style="display:inline-block;background:#2563eb;color:white;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:700;margin:20px 0;">Verify Email Address</a>
      <p style="color:#64748b;font-size:13px;">If you didn't create an account, you can safely ignore this email. This link expires in 24 hours.</p>
    `),
  });
}

export async function sendPasswordResetEmail(email: string, name: string, token: string) {
  const link = `${SITE_URL}/auth/reset-password?token=${token}`;
  await transporter.sendMail({
    from: FROM, to: email,
    subject: 'Reset Your Password — The Placement Hub',
    html: emailTemplate(`Password Reset Request`, `
      <p>Hi ${name}, we received a request to reset your password.</p>
      <a href="${link}" style="display:inline-block;background:#2563eb;color:white;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:700;margin:20px 0;">Reset Password</a>
      <p style="color:#64748b;font-size:13px;">This link expires in 1 hour. If you didn't request this, please ignore this email.</p>
    `),
  });
}

export async function sendApplicationStatusEmail(
  email: string, name: string, jobTitle: string,
  status: string, companyName: string, note?: string
) {
  const statusLabels: Record<string, { label: string; color: string }> = {
    reviewing:           { label: 'Under Review',       color: '#f59e0b' },
    shortlisted:         { label: 'Shortlisted 🎉',     color: '#2563eb' },
    interview_scheduled: { label: 'Interview Scheduled', color: '#7c3aed' },
    offered:             { label: 'Offer Extended 🎉',   color: '#059669' },
    hired:               { label: 'Hired! 🎊',           color: '#059669' },
    rejected:            { label: 'Not Selected',        color: '#dc2626' },
  };
  const s = statusLabels[status] || { label: status, color: '#64748b' };
  await transporter.sendMail({
    from: FROM, to: email,
    subject: `Application Update: ${jobTitle} — The Placement Hub`,
    html: emailTemplate(`Application Status Update`, `
      <p>Hi ${name},</p>
      <p>Your application for <strong>${jobTitle}</strong> at <strong>${companyName}</strong> has been updated.</p>
      <div style="background:#f8faff;border-left:4px solid ${s.color};padding:16px;border-radius:8px;margin:20px 0;">
        <strong style="color:${s.color};font-size:18px;">${s.label}</strong>
      </div>
      ${note ? `<p><strong>Message from recruiter:</strong> ${note}</p>` : ''}
      <a href="${SITE_URL}/dashboard/applications" style="display:inline-block;background:#2563eb;color:white;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:700;">View My Applications</a>
    `),
  });
}

export async function sendContactConfirmation(email: string, name: string) {
  await transporter.sendMail({
    from: FROM, to: email,
    subject: 'We received your message — The Placement Hub',
    html: emailTemplate(`Thanks for reaching out, ${name}!`, `
      <p>We've received your enquiry and our team will get back to you within <strong>24 business hours</strong>.</p>
      <p>In the meantime, feel free to explore our <a href="${SITE_URL}/career-tips">Career Tips</a> or <a href="${SITE_URL}/jobs">Browse Open Jobs</a>.</p>
    `),
  });
}

function emailTemplate(heading: string, body: string): string {
  return `
  <!DOCTYPE html><html><head><meta charset="UTF-8"></head>
  <body style="margin:0;padding:0;background:#f8faff;font-family:'Segoe UI',Arial,sans-serif;">
    <div style="max-width:560px;margin:40px auto;background:white;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
      <div style="background:linear-gradient(135deg,#0a1628,#1a3a7c);padding:32px;text-align:center;">
        <h1 style="color:white;font-size:22px;margin:0;font-weight:800;">The Placement Hub</h1>
        <p style="color:rgba(255,255,255,0.6);margin:4px 0 0;font-size:13px;">Career Placement & HR Services</p>
      </div>
      <div style="padding:32px;">
        <h2 style="color:#0a1628;font-size:20px;margin:0 0 16px;">${heading}</h2>
        ${body}
      </div>
      <div style="background:#f8faff;padding:20px;text-align:center;border-top:1px solid #e2e8f0;">
        <p style="color:#94a3b8;font-size:12px;margin:0;">© 2025 The Placement Hub · Lahore, Pakistan</p>
        <p style="color:#94a3b8;font-size:12px;margin:4px 0 0;">
          <a href="${SITE_URL}" style="color:#2563eb;">Website</a> · 
          <a href="mailto:info@theplacementhub.pk" style="color:#2563eb;">Contact</a>
        </p>
      </div>
    </div>
  </body></html>`;
}
