// Verifies the PIN server-side and returns signed image URLs.
// Private photos live OUTSIDE the public folder, so they cannot be reached without the PIN.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PIN = String(process.env.PRIVATE_PIN || 'Z184').trim().toUpperCase();
const key = () => crypto.createHash('sha256').update('abizi-private:' + PIN + ':' + (process.env.PRIVATE_SECRET || '')).digest();
const sign = id => crypto.createHmac('sha256', key()).update(id).digest('hex').slice(0, 32);

function dir() {
  const c = [path.join(__dirname, 'private-images'), path.join(__dirname, '..', '..', 'private-images'),
    path.join(process.env.LAMBDA_TASK_ROOT || '', 'private-images'), path.join(process.cwd(), 'private-images')];
  return c.find(p => fs.existsSync(p));
}
const title = f => f.replace(/\.jpe?g$/i, '').replace(/^private-/, '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const json = (code, body) => ({ statusCode: code, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });

exports.handler = async (event) => {
  if (event.httpMethod === 'GET') {            // image delivery
    const { id, t } = event.queryStringParameters || {};
    const d = dir();
    if (!id || !t || !d || !/^[a-z0-9._-]+\.jpe?g$/i.test(id)) return json(400, { error: 'Bad request' });
    const a = Buffer.from(sign(id)), b = Buffer.from(String(t));
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return json(403, { error: 'Not allowed' });
    const file = path.join(d, id);
    if (!fs.existsSync(file)) return json(404, { error: 'Not found' });
    return { statusCode: 200, isBase64Encoded: true, body: fs.readFileSync(file).toString('base64'),
      headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=3600', 'X-Robots-Tag': 'noindex' } };
  }
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });
  let pin = ''; try { pin = String(JSON.parse(event.body || '{}').pin || '').trim().toUpperCase(); } catch (e) {}
  await new Promise(r => setTimeout(r, 600));  // slows down guessing
  if (!pin || pin.length !== PIN.length || !crypto.timingSafeEqual(Buffer.from(pin), Buffer.from(PIN)))
    return json(401, { error: 'That PIN was not recognised. Please check it or contact Abizi Studios.' });
  const d = dir();
  const files = d ? fs.readdirSync(d).filter(f => /\.jpe?g$/i.test(f)).sort() : [];
  return json(200, { items: files.map(f => ({ id: f, title: title(f), url: `/.netlify/functions/private?id=${encodeURIComponent(f)}&t=${sign(f)}` })) });
};
