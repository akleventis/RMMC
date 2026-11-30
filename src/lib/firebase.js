import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { collection, doc, getDoc, getDocs, getFirestore, orderBy, query, writeBatch } from 'firebase/firestore'

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
})

export const auth = getAuth(app)
const db = getFirestore(app)

// the firebase project is shared, so all rmmc data lives under sites/rmmc
export const col = (name) => collection(db, 'sites', 'rmmc', name)
export const ref = (name, id) => doc(col(name), id)

export async function listOrdered(name) {
  const snap = await getDocs(query(col(name), orderBy('display_order')))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getSetting(key) {
  const snap = await getDoc(ref('settings', key))
  return snap.data()?.value
}

export function swapOrder(name, a, b) {
  const batch = writeBatch(db)
  batch.update(ref(name, a.id), { display_order: b.display_order })
  batch.update(ref(name, b.id), { display_order: a.display_order })
  return batch.commit()
}

export const attempt = (promise) => promise.then(() => null, (err) => err)
