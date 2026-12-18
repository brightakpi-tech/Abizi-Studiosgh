// Returns the price list only after the correct password is entered (checked on the server).
const crypto = require('crypto');
const data = require('./packages-data.json');
const PASS = String(process.env.PACKAGES_PASSWORD || 'Z326Abizi').trim().toLowerCase();
const json = (c, b) => ({ statusCode: c, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(b) });
exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });
  let pw = ''; try { pw = String(JSON.parse(event.body || '{}').password || '').trim().toLowerCase(); } catch (e) {}
  await new Promise(r => setTimeout(r, 600));
  const ok = pw.length === PASS.length && crypto.timingSafeEqual(Buffer.from(pw), Buffer.from(PASS));
  if (!ok) return json(401, { error: 'That password was not recognised. Please check it or request it on WhatsApp.' });
  return json(200, data);
};
