// Firebase sync layer, bundled into www/sync.js. Exposes window.QSync.
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentSingleTabManager, doc, setDoc, collection, onSnapshot } from 'firebase/firestore';

let app, auth, fs, unsub = null, user = null;
const listeners = { status: () => {}, data: () => {} };

function start(config) {
  if (app || !config || !config.apiKey) return false;
  app = initializeApp(config);
  auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
  try { fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentSingleTabManager() }) }); }
  catch (e) { fs = initializeFirestore(app, {}); }
  onAuthStateChanged(auth, u => {
    user = u; if (unsub) { unsub(); unsub = null; }
    listeners.status({ signedIn: !!u, email: u?.email || '' });
    if (u) {
      unsub = onSnapshot(collection(fs, 'users', u.uid, 'state'), { includeMetadataChanges: true }, snap => {
        listeners.data(snap.docs.map(d => ({ id: d.id, data: d.data() })), {
          fromCache: snap.metadata.fromCache, pending: snap.metadata.hasPendingWrites });
      }, err => listeners.status({ signedIn: true, email: u.email, error: err.code || String(err) }));
    }
  });
  return true;
}

// Merge-write: only the fields given are changed, so two devices editing different words never clash.
async function write(id, body) {
  if (!user) return;
  await setDoc(doc(fs, 'users', user.uid, 'state', id), body, { merge: true });
}

window.QSync = {
  start,
  onStatus: f => { listeners.status = f; },
  onData: f => { listeners.data = f; },
  signIn: (e, p) => signInWithEmailAndPassword(auth, e, p),
  signUp: (e, p) => createUserWithEmailAndPassword(auth, e, p),
  reset: e => sendPasswordResetEmail(auth, e),
  signOut: () => signOut(auth),
  write,
  get ready() { return !!app; },
  get signedIn() { return !!user; },
};

// Offline text-to-speech: Android's own voice inside the APK, the browser's voice on the web.
import { TextToSpeech } from '@capacitor-community/text-to-speech';
window.QTTS = { speak: t => TextToSpeech.stop().catch(() => {}).then(() => TextToSpeech.speak({ text: t, lang: 'en-US', rate: 0.9 })) };
