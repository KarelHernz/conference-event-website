import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import {getDatabase, get, ref, push, set} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-database.js";
import {getAuth, createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

// Configuração do Firebase
const app = initializeApp({
    apiKey: "AIzaSyB6TgO2ICRUEygiEk4plGs01xGuZzlOWlo",
    authDomain: "conference-event-4cbf9.firebaseapp.com",
    databaseURL: "https://conference-event-4cbf9-default-rtdb.europe-west1.firebasedatabase.app"
});
const auth = getAuth(app);

const db = getDatabase(app); 
const refParticipantes = ref(db, "users/participantes"); //Referencia à chave participantes
const refAdmin = ref(db, "users/admin"); //Referencia à chave admins

//Formatação dos dados para um array de objetos com os seus ids
async function getParticipantes(){
    try{
        const snapshot = await get(refParticipantes);

        //Se a referencia não existir retorna uma lista vazia
        if (!snapshot.exists()) {
            return [];
        }

        //Em caso que o nó estiver vazio retorna uma lista vazia
        const dados = snapshot.val();
        if (!dados || typeof dados !== "object") {
            return [];
        }

        //Retorna uma lista de objetos com a chave id do utilizador
        return Object.entries(dados).map(([id, user]) => ({
            id,
            ...(typeof user === "object" && user !== null ? user : { valor: user })
        }));
    }catch(err){
        console.error(err);
        return [];
    }
}

async function insertParticipante(firstName, lastName, email){
    try{
        const newId = push(refParticipantes); 

        await set(newId,{
                firstName: firstName.trim(), 
                lastName: lastName.trim(), 
                email: email.toLowerCase(), 
                dataRegisto: (new Date).toLocaleDateString("pt-PT")
            });

        return newId.key;
    }catch(err){
        console.error(err);
        return null;
    }
}

async function insertAdmin(email, password){
    try{
        const newId = push(refAdmin); 

        await set(newId, {
            email: email.toLowerCase(), 
            password: password.trim(),
            dataRegisto: (new Date).toLocaleDateString("pt-PT")
        });
        await createUserWithEmailAndPassword(
            auth,
            emailInput.value.trim(),
            passwordInput.value
        );

        return newId.key;
    }catch(err){
        console.error(err);
        return null;
    }
}

//Função para verificar a existência de x email na base de dados e evitar emails duplicados
function validateEmail(email, array) {
    return array.some(element => element.email === email.trim().toLowerCase());
}

export {getParticipantes, insertParticipante, insertAdmin, validateEmail};