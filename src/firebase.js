import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth'
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
} from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyAKSTGimAYlaJKYgSNdlYBwHN6ORXYtIJc',
  authDomain: 'turkce-ogren-18082.firebaseapp.com',
  projectId: 'turkce-ogren-18082',
  storageBucket: 'turkce-ogren-18082.firebasestorage.app',
  messagingSenderId: '107238917423',
  appId: '1:107238917423:web:8abf4d03ebd4d365b98dda',
  measurementId: 'G-KKT87YSRCH',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

/**
 * Ensure there is a persistent anonymous user. Resolves with the uid.
 * The anonymous account persists across visits automatically (IndexedDB),
 * so progress stays tied to the same user without any login form.
 */
export function ensureAuth() {
  return new Promise((resolve, reject) => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        unsub()
        resolve(user.uid)
      } else {
        signInAnonymously(auth).catch((err) => {
          unsub()
          reject(err)
        })
      }
    })
  })
}

const emptyProgress = () => ({
  completedLevels: {}, // { [levelId]: { bestScore, total, completedAt } }
  lastLevel: 1,
  struggledWords: {}, // { [turkishWord]: missCount }
  streak: 0, // consecutive active days
  lastActiveDay: null, // YYYY-MM-DD of last activity
})

export async function loadProgress(uid) {
  try {
    const ref = doc(db, 'users', uid, 'state', 'progress')
    const snap = await getDoc(ref)
    if (snap.exists()) {
      return { ...emptyProgress(), ...snap.data() }
    }
  } catch (err) {
    console.warn('loadProgress failed, using local defaults', err)
  }
  return emptyProgress()
}

export async function saveProgress(uid, progress) {
  try {
    const ref = doc(db, 'users', uid, 'state', 'progress')
    await setDoc(ref, progress, { merge: true })
  } catch (err) {
    console.warn('saveProgress failed', err)
  }
}
