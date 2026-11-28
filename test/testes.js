import { getParticipantes, getAdmins, insertParticipante} from "../index.js";

//Obtem os dados da base de dados
const getEmailParticipantes = document.getElementById("getEmailParticipantes");
const getEmailAdmin = document.getElementById("getEmailAdmin");

const listaParticipantes = await getParticipantes();
const listaAdmins = await getAdmins();

//Gets----------------------------------------------------
if(listaParticipantes != null){
    listaParticipantes.forEach(element => {
    getEmailParticipantes.innerText+=element.email + "||"
  });
}

if(listaAdmins != null){
    listaAdmins.forEach(element => {
    getEmailAdmin.innerText+=element.email + "||"
  });
}
//--------------------------------------------------------

//Insert
const email = document.getElementById("email");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const bttInsert = document.getElementById("bttInsert");

bttInsert.addEventListener("click", function () {
  let dataRegisto = (new Date).toLocaleDateString("en-GB");
  insertParticipante(firstName.value, lastName.value, email.value, dataRegisto);
});
//---------------------------------------------------------