import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import {getDatabase, get, ref, push, set} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-database.js";

// Configuração do Firebase
const app = initializeApp({
    databaseURL: "https://conference-event-4cbf9-default-rtdb.europe-west1.firebasedatabase.app/"
});

const db = getDatabase(app); 
const refParticipantes = ref(db, "users/participantes"); //Referencia à chave participantes
const refAdmin = ref(db, "users/admin"); //Referencia à chave admins

async function getParticipantes(){
    return normalizar(refParticipantes);
}

async function getAdmins(){
    return normalizar(refAdmin);
}

//Formatação dos dados para um array de objetos com os seus ids
async function normalizar(referencia){
    try{
        const snapshot = await get(referencia);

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

// Obter participantes
async function getParticipantes() {
    const snapshot = await get(refParticipantes);

    if (!snapshot.exists()) {
        return [];
    }

    const dados = snapshot.val();

    return Object.entries(dados).map(([id, user]) => ({
        id,
        ...user
    }));
}

// Obter administradores
async function getAdmins() {
    const snapshot = await get(refAdmin);

    if (!snapshot.exists()) {
        return [];
    }
}


async function insertParticipante(firstName, lastName, email, dataRegisto){
    try{
        const newId = push(refParticipantes); 

        await set(newId,{
                firstName: firstName.trim(), 
                lastName: lastName.trim(), 
                email: email.toLowerCase(), 
                dataRegisto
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
            password: password.trim()
        });

        return newId.key;
    }catch(err){
        console.error(err);
        return null;
    }
}

export {getParticipantes, getAdmins, insertParticipante, insertAdmin};