// ── Firebase Configuration ─────────────────────────────
// Substitua com suas credenciais do Firebase Console
// Se não configurar, o app usará apenas localStorage (sem sincronização na nuvem)
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_PROJETO.firebaseapp.com",
  databaseURL: "https://SEU_PROJETO-default-rtdb.firebaseio.com",
  projectId: "SEU_PROJETO",
  storageBucket: "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};

// Inicializar Firebase apenas se as credenciais forem válidas
if (typeof firebase !== 'undefined' && firebaseConfig.apiKey !== "SUA_API_KEY") {
  try {
    firebase.initializeApp(firebaseConfig);
    console.log('Firebase inicializado com sucesso');
  } catch (e) {
    console.warn('Firebase não inicializado:', e);
  }
} else {
  console.log('Firebase não configurado - usando apenas localStorage');
}
