import { getParticipantes, getAdmins, insertParticipante, validateEmail} from "../index.js";

//Obtem os dados da base de dados
const getEmailParticipantes = document.getElementById("getEmailParticipantes");
const getEmailAdmin = document.getElementById("getEmailAdmin");

const listaParticipantes = await getParticipantes();
const listaAdmins = await getAdmins();

let logValue = localStorage.getItem('log');
if (logValue != 'true') {
    alert('Não tem autorizações necessárias para aceder a esta página.');
    window.location.href = '../pages/login.html';
}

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

//Insert--------------------------------------------------
const email = document.getElementById("email");
const error = document.getElementById("error");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const bttInsert = document.getElementById("bttInsert");

bttInsert.addEventListener("click", function () {
  if(firstName.value != "" && lastName.value != "" && email.value != ""){
    //Validação do email para evitar emails duplicados na bd
    if (validateEmail(email.value, listaParticipantes)){
      error.style.display = 'block';
    }
    else{
      error.style.display = 'none';
      insertParticipante(firstName.value, lastName.value, email.value);
      alert("Inscrição realizada com sucesso!");
    }
  }
});
//---------------------------------------------------------