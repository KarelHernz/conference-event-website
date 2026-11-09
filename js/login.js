const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        event.preventDefault();
        alert("Preenche todos os campos!");
    }

});
