// The email Kingshand receives for each website enquiry.
// Mail apps ignore stylesheets and web fonts, so this uses tables and inline styles.

export interface Enquiry {
  name: string;
  email: string;
  service: string;
  source: string;
  message: string;
}

const NO_SERVICE = 'Not sure yet';
const serif = "Gloock,Georgia,'Times New Roman',serif";
const sans = "'Hanken Grotesk',-apple-system,'Segoe UI',Arial,sans-serif";

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function enquiryEmail({ name, email, service, source, message }: Enquiry, logoCid: string, sentAt = new Date()) {
  const subject = `New enquiry from ${name}${service === NO_SERVICE ? '' : `: ${service}`}`;
  const sent = `${sentAt.toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/London' })} (UK time)`;
  const replyHref = `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent('Your enquiry to Kingshand')}`;

  const text = `Name: ${name}\nEmail: ${email}\nService: ${service}${source ? `\nHeard via: ${source}` : ''}\nSent: ${sent}\n\n${message}\n`;

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 16px 10px 0;border-bottom:1px solid #d5ddf3;font-size:14px;color:#3d4766;width:80px;vertical-align:top">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #d5ddf3;font-size:16px;color:#0b1537;font-weight:600;word-break:break-word">${value}</td>
    </tr>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#e9eefc;font-family:${sans}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9eefc"><tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden">
    <tr><td style="background:#06164a;padding:20px 28px">
      <img src="cid:${logoCid}" width="60" height="45" alt="" style="vertical-align:middle">
      <span style="font-family:${serif};font-size:24px;color:#ffffff;vertical-align:middle;padding-left:10px">Kingshand</span>
    </td></tr>
    <tr><td style="padding:28px">
      <h1 style="margin:0 0 4px;font-family:${serif};font-weight:400;font-size:26px;color:#0a2c86">New enquiry</h1>
      <p style="margin:0 0 20px;font-size:14px;color:#3d4766">${escape(sent)}</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row('Name', escape(name))}${row('Email', `<a href="${escape(replyHref)}" style="color:#1546c4">${escape(email)}</a>`)}${row('Service', escape(service))}${source ? row('Heard via', escape(source)) : ''}
      </table>
      <div style="margin:24px 0;padding:18px 20px;background:#e9eefc;border-radius:8px;font-size:16px;line-height:1.6;color:#0b1537;word-break:break-word">${escape(message).replace(/\r?\n/g, '<br>')}</div>
      <a href="${escape(replyHref)}" style="display:inline-block;background:#0a2c86;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 26px;border-radius:999px">Reply to ${escape(name)}</a>
    </td></tr>
    <tr><td style="padding:16px 28px;border-top:1px solid #d5ddf3;font-size:13px;color:#3d4766">Sent from the contact form on the Kingshand website.</td></tr>
  </table>
</td></tr></table>
</body>
</html>`;

  return { subject, text, html };
}
