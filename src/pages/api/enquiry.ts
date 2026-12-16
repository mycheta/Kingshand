import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import nodemailer from 'nodemailer';
import { services } from '../../data/services';
import { sources } from '../../data/sources';
import { enquiryEmail } from '../../lib/enquiryEmail';
import logo from '../../assets/mail-logo.png?inline';

export const prerender = false;

const reply = (status: number, ok: boolean) => Response.json({ ok }, { status });

export const POST: APIRoute = async ({ request }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, false);
  }
  const field = (key: string) => String(form.get(key) ?? '').trim();

  // Hidden trap field: people never see it, so anything in it is a bot.
  // Answer as if it worked so the bot learns nothing.
  if (field('company_url')) return reply(200, true);

  // Collapse line breaks in anything that ends up in a mail header.
  const line = (key: string) => field(key).replace(/\s+/g, ' ');
  const name = line('name');
  const email = field('email');
  const message = field('message');
  const service = services.find((s) => s.name === field('service'))?.name ?? 'Not sure yet';
  const source = Object.values(sources).flat().find((s) => s === field('source')) ?? '';

  const valid =
    name.length > 0 && name.length <= 100 &&
    email.length <= 200 && /^[^\s@<>,;]+@[^\s@<>,;]+$/.test(email) &&
    message.length > 0 && message.length <= 5000;
  if (!valid) return reply(400, false);

  const host = getSecret('MAIL_HOST');
  const user = getSecret('MAIL_USERNAME');
  const pass = getSecret('MAIL_PASSWORD');
  const to = getSecret('MAIL_TO_ADDRESS');
  if (!host || !user || !pass || !to) {
    console.error('Enquiry not sent: mail settings are missing.');
    return reply(500, false);
  }

  const port = Number(getSecret('MAIL_PORT') || 465);
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: (getSecret('MAIL_SECURE') ?? String(port === 465)) === 'true',
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });

  try {
    await transport.sendMail({
      from: { name: getSecret('MAIL_FROM_NAME') || 'Kingshand', address: getSecret('MAIL_FROM_ADDRESS') || user },
      to,
      replyTo: { name, address: email },
      ...enquiryEmail({ name, email, service, source, message }, 'logo@kingshand'),
      attachments: [{ filename: 'kingshand.png', path: logo, cid: 'logo@kingshand' }],
    });
  } catch (error) {
    console.error('Enquiry not sent:', (error as Error).message);
    return reply(502, false);
  }
  return reply(200, true);
};
