// The contact form of ibrahimqasmi.com. Sends one email through Resend.
// In Vercel, Settings, Environment Variables: RESEND_API_KEY. Without it the form says that it did not work and shows the address.
// CONTACT_FROM is optional: another address of a domain that is verified in Resend.
const TO = process.env.CONTACT_TO || 'ibrahimqasmi00@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Ibrahim Qasmi website <contact@mail.ibrahimqasmi.com>';
const TOPICS = ['Research', 'Work or a project', 'Consultation', 'Judging or a talk', 'Mentoring', 'A question',
  // The form on kaggle.ibrahimqasmi.com
  'Datasets', 'Code', 'Competitions', 'Something else',
  // The services (src/data/services.ts)
  'Kaggle mentoring', 'Career questions', 'Research together', 'Data science and machine learning', 'CV and document review'];

const answer = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const line = (value, max) => String(value ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

export async function POST(request) {
  let data;
  try {
    const text = await request.text();
    if (text.length > 20000) return answer(413, { error: 'too long' });
    data = JSON.parse(text);
  } catch { return answer(400, { error: 'not readable' }); }
  if (!data || typeof data !== 'object') return answer(400, { error: 'not readable' });

  // People do not see this field, only robots fill it. They get a friendly answer and no email is sent
  if (data.website) return answer(200, { ok: true });

  // The question box on /thoughts: name and email are not needed there
  const question = data.kind === 'question';
  const name = line(data.name, 100) || (question ? 'Someone' : ''), email = line(data.email, 200), message = String(data.message ?? '').trim().slice(0, 5000);
  const about = line(data.about, 300);
  const topic = question ? (about ? 'Reply to a thought' : 'Question for the thoughts page') : TOPICS.includes(data.topic) ? data.topic : 'A question';
  if (!name || message.length < (question ? 5 : 10) || !(question && !email) && !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email)) return answer(422, { error: 'incomplete' });

  if (!process.env.RESEND_API_KEY) return answer(503, { error: 'not set up' });
  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      // Plain text only, so nothing a visitor writes can act as a page
      body: JSON.stringify({ from: FROM, to: [TO], ...(email && { reply_to: email }), subject: `${topic}: ${name}`, text: `${about ? `About: ${about}\n\n` : ''}${message}\n\n${name}\n${email || 'No email address'}` }),
    });
    if (sent.ok) return answer(200, { ok: true });
    console.error('Resend answered', sent.status);
  } catch (error) { console.error('Resend could not be reached', error?.name); }
  return answer(502, { error: 'not sent' });
}
