// Bidiex — APK download in exchange for a contact.
//
// The site's download buttons open a short form (DownloadForm.astro: name,
// email, occupation, consent). This function validates it, stores the lead,
// signs a 24-hour link to the APK in the private 'apks' bucket and emails it
// from descargas@bidiex.agency through Resend, with replies going to the studio.
//
// Public endpoint (verify_jwt off): it does its own validation, a honeypot,
// a check that the email's domain can receive mail, and per-email /
// per-connection rate limits. Secrets: RESEND_API_KEY.
//
// Source of truth for the deployed function (project `bidiex`). Deploy with
// the Supabase MCP or `supabase functions deploy download-request --no-verify-jwt`.
// A new APK version: upload it to Storage > apks and update APPS below and
// src/data/projects.js. Email images live in public/email/ on the site.
import { createClient } from 'npm:@supabase/supabase-js@2.47.10';

const SITE = 'https://www.bidiex.agency';
const APPS: Record<string, { name: string; file: string; version: string; size: string; android: string }> = {
  carcopilot: { name: 'CarCopilot', file: 'carcopilot-0.19.5.apk', version: '0.19.5', size: '6,4 MB', android: '10' },
  moneycontrol: { name: 'MoneyControl', file: 'moneycontrol-4.29.apk', version: '4.29', size: '6 MB', android: '10' },
  block: { name: 'Block', file: 'block-5.3.apk', version: '5.3', size: '4,9 MB', android: '10' },
  nowaste: { name: 'NoWaste', file: 'nowaste-2.2.apk', version: '2.2', size: '2 MB', android: '11' },
};
// The choices the form offers; 'otro' requires a short description.
const OCCUPATIONS = ['negocio', 'empleado', 'independiente', 'estudiante', 'tecnologia', 'otro'];

const ORIGINS = ['https://www.bidiex.agency', 'https://bidiex.agency', 'http://localhost:4321', 'http://localhost:4329'];
const LINK_HOURS = 24;
const MAX_PER_EMAIL_HOUR = 3;
const MAX_PER_IP_HOUR = 8;
const FROM = 'Bidiex <descargas@bidiex.agency>';
const REPLY_TO = 'soportebidiex@gmail.com';
// Throwaway inboxes: the link would arrive, the contact would be worthless.
const DISPOSABLE = new Set([
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.info', 'sharklasers.com', '10minutemail.com', 'tempmail.com',
  'temp-mail.org', 'yopmail.com', 'yopmail.net', 'trashmail.com', 'getnada.com', 'dispostable.com', 'maildrop.cc',
  'throwawaymail.com', 'fakeinbox.com', 'mintemail.com', 'emailondeck.com', 'mohmal.com', 'tempail.com', 'moakt.com',
]);

const cors = (origin: string | null) => ({
  'Access-Control-Allow-Origin': origin && ORIGINS.includes(origin) ? origin : ORIGINS[0],
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type, authorization, apikey, x-client-info',
  'Vary': 'Origin',
});

const json = (body: unknown, status: number, origin: string | null) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), 'content-type': 'application/json' } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const EMAIL = /^[^\s@<>()\[\],;:"]+@[^\s@<>()\[\],;:"]+\.[a-z]{2,}$/i;

/** Text a person would write: enough letters, a vowel, no key held down. */
function looksReal(s: string, minLetters: number) {
  const letters = s.match(/\p{L}/gu) ?? [];
  if (letters.length < minLetters) return false;
  if (!/[aeiouáéíóúü]/i.test(s)) return false;
  if (/(.)\1{3,}/i.test(s)) return false;
  if (/[bcdfghjklmnñpqrstvwxz]{6,}/i.test(s)) return false;
  return true;
}

/** Whether the domain can receive mail. Fails open: a DNS hiccup is not the visitor's fault. */
async function canReceive(domain: string) {
  for (const type of ['MX', 'A'] as const) {
    try {
      const r = await Deno.resolveDns(domain, type);
      if (r.length) return true;
    } catch (e) {
      if (!(e instanceof Deno.errors.NotFound)) return true;
    }
  }
  return false;
}

async function sha256(s: string) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function email(lang: string, first: string, appId: string, app: { name: string; version: string; size: string; android: string }, url: string) {
  const es = lang !== 'en';
  const t = es
    ? { subject: `Tu descarga de ${app.name}`, pre: `El enlace para instalar ${app.name} en tu Android. Vence en ${LINK_HOURS} horas.`, hi: `Hola, ${first}`, lead: `Aquí está ${app.name}, lista para instalar en tu Android.`, button: `Descargar ${app.name}`, meta: `APK · v${app.version} · ${app.size} · Android ${app.android}+`, expires: `El enlace vence en ${LINK_HOURS} horas. Si vence, vuelve a pedirlo en bidiex.agency.`, howTitle: 'Cómo instalarla', how: ['Toca el botón y descarga el archivo.', 'Ábrelo desde la notificación o desde Archivos › Descargas.', 'Si Android lo pide, permite instalar apps de esta fuente y toca «Instalar».'], pitchTitle: '¿Una app así para tu negocio?', pitch: 'Diseñamos y construimos software a la medida. Responde este correo y te contamos cómo la haríamos.', site: 'Conoce Bidiex', footer: `Recibes este correo porque pediste descargar ${app.name} en bidiex.agency.`, policy: 'Política de datos' }
    : { subject: `Your ${app.name} download`, pre: `The link to install ${app.name} on your Android phone. It expires in ${LINK_HOURS} hours.`, hi: `Hi ${first},`, lead: `Here is ${app.name}, ready to install on your Android phone.`, button: `Download ${app.name}`, meta: `APK · v${app.version} · ${app.size} · Android ${app.android}+`, expires: `The link expires in ${LINK_HOURS} hours. If it does, request it again at bidiex.agency.`, howTitle: 'How to install it', how: ['Tap the button and download the file.', 'Open it from the notification or from Files › Downloads.', 'If Android asks, allow installs from this source and tap “Install”.'], pitchTitle: 'An app like this for your business?', pitch: 'We design and build custom software. Reply to this email and we will tell you how we would build it.', site: 'Visit Bidiex', footer: `You are receiving this email because you asked to download ${app.name} at bidiex.agency.`, policy: 'Data policy' };
  const font = "Inter,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  const html = `<!doctype html><html lang="${es ? 'es' : 'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(t.subject)}</title></head>
<body style="margin:0;padding:0;background:#eef1f8;font-family:${font};color:#0b1033;-webkit-font-smoothing:antialiased">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(t.pre)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f8;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px">
<tr><td style="background:#2236e0;background-image:linear-gradient(180deg,#08108a 0%,#2236e0 100%);border-radius:24px 24px 0 0;padding:26px 32px" align="left">
  <a href="${SITE}/?utm_source=email&amp;utm_medium=descarga" style="text-decoration:none"><img src="${SITE}/email/bidiex-logo-white.png" width="104" height="30" alt="Bidiex" style="display:block;border:0;height:30px;width:104px;color:#ffffff;font-size:22px;font-weight:700"></a>
</td></tr>
<tr><td style="background:#ffffff;border-radius:0 0 24px 24px;padding:32px 32px 28px">
  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td style="padding-right:14px;vertical-align:middle"><img src="${SITE}/email/${appId}.png" width="64" height="64" alt="${esc(app.name)}" style="display:block;border:0;border-radius:15px;width:64px;height:64px"></td>
    <td style="vertical-align:middle"><div style="font-size:20px;font-weight:700;line-height:1.2">${esc(app.name)}</div><div style="padding-top:3px;font-size:13px;color:#8a91b4">${esc(t.meta)}</div></td>
  </tr></table>
  <div style="padding-top:24px;font-size:24px;font-weight:700;line-height:1.25">${esc(t.hi)}</div>
  <div style="padding-top:8px;font-size:16px;line-height:1.55;color:#4a5178">${esc(t.lead)}</div>
  <div style="padding-top:24px"><a href="${url}" style="display:inline-block;background:#2f44f0;color:#ffffff;text-decoration:none;font-weight:700;font-size:16px;padding:15px 30px;border-radius:999px">${esc(t.button)}</a></div>
  <div style="padding-top:10px;font-size:13px;line-height:1.5;color:#8a91b4">${esc(t.expires)}</div>
  <div style="padding-top:26px;font-size:15px;font-weight:700">${esc(t.howTitle)}</div>
  <div style="padding-top:6px;font-size:14px;line-height:1.65;color:#4a5178">${t.how.map((s, i) => `${i + 1}. ${esc(s)}`).join('<br>')}</div>
  <div style="margin-top:26px;background:#e8ecff;border-radius:18px;padding:18px 20px">
    <div style="font-size:15px;font-weight:700;color:#0b1033">${esc(t.pitchTitle)}</div>
    <div style="padding-top:4px;font-size:14px;line-height:1.55;color:#4a5178">${esc(t.pitch)}</div>
    <div style="padding-top:10px"><a href="${SITE}/?utm_source=email&amp;utm_medium=descarga" style="color:#2f44f0;font-size:14px;font-weight:700;text-decoration:none">${esc(t.site)} →</a></div>
  </div>
</td></tr>
<tr><td style="padding:20px 32px 0" align="center">
  <img src="${SITE}/email/bidiex-logo-navy.png" width="70" height="20" alt="Bidiex" style="display:block;border:0;width:70px;height:20px;opacity:.55;color:#8a91b4;font-size:13px">
  <div style="padding-top:10px;font-size:12px;line-height:1.5;color:#8a91b4">${esc(t.footer)}<br><a href="${SITE}/politica-de-datos" style="color:#8a91b4">${esc(t.policy)}</a></div>
</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${t.hi}\n\n${t.lead}\n\n${t.button}: ${url}\n${t.meta}\n${t.expires}\n\n${t.howTitle}\n${t.how.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${t.pitchTitle}\n${t.pitch}\n${SITE}\n\n${t.footer}\n${t.policy}: ${SITE}/politica-de-datos`;
  return { subject: t.subject, html, text };
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(origin) });
  if (req.method !== 'POST') return json({ error: 'method' }, 405, origin);
  if (origin && !ORIGINS.includes(origin)) return json({ error: 'origin' }, 403, origin);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: 'invalid' }, 400, origin); }

  // Honeypot: people never see this field; bots fill it. Pretend it worked.
  if (clean(body.website, 200)) return json({ ok: true }, 200, origin);

  const name = clean(body.name, 120);
  const addr = clean(body.email, 254).toLowerCase();
  const occupation = clean(body.occupation, 40);
  const detail = occupation === 'otro' ? clean(body.occupation_detail, 80) : '';
  const appId = clean(body.app, 40);
  const lang = body.lang === 'en' ? 'en' : 'es';
  const source = clean(body.source, 40) || 'web';
  const app = APPS[appId];
  if (!app || body.consent !== true) return json({ error: 'invalid' }, 400, origin);
  if (!looksReal(name, 2)) return json({ error: 'invalid', field: 'name' }, 400, origin);
  if (!EMAIL.test(addr)) return json({ error: 'invalid', field: 'email' }, 400, origin);
  if (!OCCUPATIONS.includes(occupation)) return json({ error: 'invalid', field: 'occupation' }, 400, origin);
  if (occupation === 'otro' && !looksReal(detail, 3)) return json({ error: 'invalid', field: 'occupation_detail' }, 400, origin);
  const domain = addr.split('@')[1];
  if (DISPOSABLE.has(domain) || !(await canReceive(domain))) return json({ error: 'invalid', field: 'email' }, 400, origin);

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim();
  const ipHash = ip ? await sha256(`${Deno.env.get('SUPABASE_URL')}|${ip}`) : null;
  const since = new Date(Date.now() - 3600_000).toISOString();

  const byEmail = await db.from('download_leads').select('id', { count: 'exact', head: true }).ilike('email', addr).gte('created_at', since);
  if ((byEmail.count ?? 0) >= MAX_PER_EMAIL_HOUR) return json({ error: 'rate' }, 429, origin);
  if (ipHash) {
    const byIp = await db.from('download_leads').select('id', { count: 'exact', head: true }).eq('ip_hash', ipHash).gte('created_at', since);
    if ((byIp.count ?? 0) >= MAX_PER_IP_HOUR) return json({ error: 'rate' }, 429, origin);
  }

  const { data: lead, error: insertError } = await db.from('download_leads')
    .insert({ name, email: addr, occupation, occupation_detail: detail || null, app: appId, lang, source, consent: true, ip_hash: ipHash })
    .select('id').single();
  if (insertError) { console.error('insert', insertError.message); return json({ error: 'server' }, 500, origin); }

  const { data: signed, error: signError } = await db.storage.from('apks').createSignedUrl(app.file, LINK_HOURS * 3600, { download: app.file });
  if (signError || !signed) { console.error('sign', signError?.message); return json({ error: 'server' }, 500, origin); }

  const msg = email(lang, name.split(' ')[0], appId, app, signed.signedUrl);
  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [addr], reply_to: REPLY_TO, subject: msg.subject, html: msg.html, text: msg.text, tags: [{ name: 'app', value: appId }] }),
  });
  if (!sent.ok) { console.error('resend', sent.status, await sent.text()); return json({ error: 'email' }, 502, origin); }

  await db.from('download_leads').update({ email_sent: true }).eq('id', lead.id);
  return json({ ok: true }, 200, origin);
});
