import { getParticipantes, insertParticipante, validateEmail } from "../database.js";

// Obter os elementos do formulário
const form = document.forms["form"];
const firstName = document.getElementById("txtFirstName");
const lastName = document.getElementById("txtLastName");
const email = document.getElementById("txtEmail");

const errorFirstName = document.getElementById("errorFirstName");
const errorLastName = document.getElementById("errorLastName");
const errorEmail = document.getElementById("errorEmail");

//Tratar o envio do formulário
form.addEventListener("submit", async function (event) {
    event.preventDefault();
    //Validação dos campos para ver se estes estão preenchidos, caso contrário, mostra uma mensagem de erro
    if(firstName.value.trim() === ""){
        errorFirstName.style.display = "block";
    }
    else{
        errorFirstName.style.display = "none";
    }

    if(lastName.value.trim() === ""){
        errorLastName.style.display = "block";
    }
    else{
        errorLastName.style.display = "none";
    }
    //------------------------------------------------------------------------------------------------------
    
    //Validar os campos
    if (firstName.value.trim() !== "" && lastName.value.trim() !== "" && email.value.trim() !== "") {

        //Obter os participantes da base de dados
        const listaParticipantes = await getParticipantes();

        //Validar se o email já existe
        if (validateEmail(email.value, listaParticipantes)) {
            errorEmail.style.display = "block";
        }
        else {
            errorEmail.style.display = "none";

            //Inserir o participante
            const resultado = await insertParticipante(
                firstName.value,
                lastName.value,
                email.value
            );

            if (resultado !== null) {
                alert("Inscrição realizada com sucesso!");

                //Limpar os campos após a inscrição
                form.reset();
            }
        }
    }
});
