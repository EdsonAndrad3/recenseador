/* Login e progresso na internet (Firebase). O passo a passo está em FIREBASE.md.
   Se FIREBASE for null, o site funciona sem login, com o progresso guardado só no navegador.
   Esses dados podem ser públicos. Quem protege o progresso são as regras do arquivo firestore.rules. */
window.FIREBASE = {
  apiKey: "AIzaSyDWy9X9fQL2TkRkpzU4InjNVkqlyWqEVfc",
  authDomain: "recenseador-16359.firebaseapp.com",
  projectId: "recenseador-16359",
  storageBucket: "recenseador-16359.firebasestorage.app",
  messagingSenderId: "898997415541",
  appId: "1:898997415541:web:137b9d10b1e8003e9fd23c"
};

/* Quem responde pelo site. Aparece na página de privacidade. */
window.RESPONSAVEL = { nome: "", contato: "" };
