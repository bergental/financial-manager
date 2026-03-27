import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCfMGSFJouCjia9cGVnl_q65xhpHNC_TvA",
  authDomain: "gerenciador-financeiro-bd8e3.firebaseapp.com",
  projectId: "gerenciador-financeiro-bd8e3",
  storageBucket: "gerenciador-financeiro-bd8e3.firebasestorage.app",
  messagingSenderId: "191441289601",
  appId: "1:191441289601:web:4291263138483c2a8f6880"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Para desenvolvimento com emuladores (opcional)
try {
  const useEmulator = import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true';
  const isDevelopment = import.meta.env.DEV;
  
  if (isDevelopment && useEmulator) {
    connectAuthEmulator(auth, 'http://localhost:9099');
    connectFirestoreEmulator(db, 'localhost', 8080);
  }
} catch (error) {
  // Silenciar detalhes para evitar exposição de dados sensíveis
  console.log('Firebase emulators connection skipped');
}

export default app;