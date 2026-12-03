import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import {getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

//Configuração do Firebase
const app = initializeApp({
    apiKey: "AIzaSyB6TgO2ICRUEygiEk4plGs01xGuZzlOWlo",
    authDomain: "conference-event-4cbf9.firebaseapp.com",
    databaseURL: "https://conference-event-4cbf9-default-rtdb.europe-west1.firebasedatabase.app"
});
const auth = getAuth(app);

//Faz o login do utilizador com o email e a password
async function login(email, password) {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return true;
    } catch (error) {
        console.error("Erro:", error);
        return false;
    }
}

//Faz o logout do utilizador
async function logout() {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Erro:", error);
    }
}

//Verifica se o utilizador está autenticado
function isUserLoggedIn() {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(Boolean(user));
    });
  });
}

export { login, logout, isUserLoggedIn };