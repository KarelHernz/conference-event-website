import { ref, get} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-database.js";
import { db } from "../index.js";

//Obtem os dados da base de dados
const users = await get(ref(db, "users"));

const getUsers = document.getElementById("getUsers");
const getEmailParticipantes = document.getElementById("getEmailParticipantes");
const getEmailAdmin = document.getElementById("getEmailAdmin");

//Formatação dos dados dos participantes
const participantes = Object.entries(users.val())
  .filter(([, user]) => user.type === "participante")
  .map(([id, user]) => ({ id, ...user }));

//Formatação dos dados dos admin 
const admin = Object.entries(users.val())
  .filter(([, user]) => user.type === "admin")
  .map(([id, user]) => ({ id, ...user }));

//Testes
getUsers.innerText += users.val() ? true : false;

participantes.forEach(element => {
    getEmailParticipantes.innerText+=element.email + "|"
});

getEmailAdmin.innerText += admin[0].email;