import { login } from "../js/auth.js";

const email = document.getElementById("email")
const password = document.getElementById("password");

const bttLogin = document.getElementById("bttLogin");
const bttMostrarPalavraPasse = document.getElementById("bttMostrarPalavraPasse");
const eye = document.getElementById("eye");

bttMostrarPalavraPasse.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        eye.src = "../images/svg/closed-eye.svg";
        eye.alt = "Esconder palavra-passe";
    } else {
        password.type = "password";
        eye.src = "../images/svg/open-eye.svg";
        eye.alt = "Mostrar palavra-passe";
    }
});

bttLogin.addEventListener("click", async function() {
    if (email.value.trim().toLowerCase() === "" || password.value === "") {
        alert("Preenche todos os campos!");
        return;
    }

    const loggedIn = await login(email.value.trim().toLowerCase(), password.value);
    if (!loggedIn) {
        alert("Email ou palavra-passe incorretos!");
        return;
    }

    window.location.href = '../pages/consulta_registos.html';
});