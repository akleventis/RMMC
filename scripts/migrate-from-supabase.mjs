// one-time copy of supabase rows into firestore sites/rmmc/*, then grants admin to the given emails
// usage: see README "Migrating from Supabase"
import { cert, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

const { SUPABASE_URL, SUPABASE_KEY, FIREBASE_SERVICE_ACCOUNT } = process.env
const adminEmails = process.argv.slice(2)
if (!SUPABASE_URL || !SUPABASE_KEY || !FIREBASE_SERVICE_ACCOUNT) {
  console.error('missing SUPABASE_URL, SUPABASE_KEY or FIREBASE_SERVICE_ACCOUNT')
  process.exit(1)
}

initializeApp({ credential: cert(JSON.parse(FIREBASE_SERVICE_ACCOUNT)) })
const site = getFirestore().doc('sites/rmmc')

async function fetchTable(table) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
  })
  if (!res.ok) throw new Error(`${table}: ${res.status} ${await res.text()}`)
  return res.json()
}

for (const table of ['announcements', 'schedule', 'links']) {
  const rows = await fetchTable(table)
  const batch = site.firestore.batch()
  for (const { id, created_at: _, ...data } of rows) batch.set(site.collection(table).doc(id), data)
  await batch.commit()
  console.log(`${table}: ${rows.length}`)
}

const settings = await fetchTable('settings')
const batch = site.firestore.batch()
for (const { key, value } of settings) batch.set(site.collection('settings').doc(key), { value })
await batch.commit()
console.log(`settings: ${settings.length}`)

for (const email of adminEmails) {
  const { uid } = await getAuth().getUserByEmail(email)
  await site.collection('admins').doc(uid).set({ email })
  console.log(`admin: ${email}`)
}
