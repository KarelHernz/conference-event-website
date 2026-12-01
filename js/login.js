import { getAdmins } from "../index.js";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Preenche todos os campos!");
        return;
    }

    const admins = await getAdmins();
    const valido = admins.some(function(admin) {
        return admin.email === username && admin.password === password;
    });

    if (!valido) {
        alert("Username ou palavra-passe incorretos!");
        return;
    }

    localStorage.setItem('log', true);
    window.location.href = '../pages/consulta_registos.html';

});