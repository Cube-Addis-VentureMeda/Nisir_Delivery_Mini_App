// apps/api/scripts/make-test-initdata.ts
// Run: npx tsx scripts/make-test-initdata.ts 999000111
// Produces a REAL, correctly-signed initData string for ANY telegram user id.
// Only possible because we hold the bot token — that's the point of the signature.
import crypto from 'crypto';

const botToken = process.env.TELEGRAM_BOT_TOKEN!;
const telegramUserId = process.argv[2] ?? '999000111';

// Build the same fields Telegram sends
const fields: Record<string, string> = {
  auth_date: String(Math.floor(Date.now() / 1000)),
  query_id: 'AAH-test-query',
  user: JSON.stringify({ id: Number(telegramUserId), first_name: 'Test', last_name: 'Customer' }),
};

// Sign exactly like Telegram does
const checkString = Object.keys(fields).sort()
  .map((k) => `${k}=${fields[k]}`).join('\n');
const secret = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest();
const hash = crypto.createHmac('sha256', secret).update(checkString).digest('hex');

// Assemble the initData string
const initData = new URLSearchParams({ ...fields, hash }).toString();
console.log('\n=== TEST INIT DATA (valid signature) ===\n');
console.log(JSON.stringify({ initData })); // paste directly as request body
console.log('\n=== TAMPERED VERSION (MUST be rejected with 401) ===\n');
const tampered = initData.replace('Test', 'Attacker'); // same hash, different content
console.log(JSON.stringify({ initData: tampered }));