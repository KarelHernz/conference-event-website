import { getParticipantes } from "../index.js";

let logValue = localStorage.getItem('log');
if (logValue != 'true') {
    alert('Tens de iniciar sessão para consultar os registos.');
    window.location.href = '../pages/login.html';
}

const txtTotalInscritos = document.getElementById("txtTotalInscritos");

const tabela = document.getElementById("registosTable");
const tbody = tabela.querySelector("tbody");

// Botão Sair
document.getElementById("bttSair").addEventListener("click", function() {
    localStorage.setItem('log', false);
    window.location.href = '../pages/login.html';
});

// Botão Exportar
document.getElementById("bttExport").addEventListener("click", function() {

    const wb = XLSX.utils.table_to_book(tabela, {
        sheet: "Registos"
    });

    XLSX.writeFile(wb, "registos.xlsx", {
        compression: true
    });

});

// Carregar participantes
async function carregarRegistos() {

    try {

        const participantes = await getParticipantes();

        tbody.innerHTML = "";

        txtTotalInscritos.textContent =
            `Total de inscrições: ${participantes.length}`;

        if (participantes.length === 0) {

            const linha = document.createElement("tr");
            const coluna = document.createElement("td");

            coluna.colSpan = 4;
            coluna.textContent = "Ainda não existem inscrições.";

            linha.appendChild(coluna);
            tbody.appendChild(linha);

            return;
        }

        participantes.forEach(function(participante) {

            const linha = document.createElement("tr");

            // Primeiro Nome
            const primeiroNome = document.createElement("td");
            primeiroNome.textContent = participante.firstName;
            // Último Nome
            const ultimoNome = document.createElement("td");
            ultimoNome.textContent = participante.lastName;
            // Email
            const email = document.createElement("td");
            email.textContent = participante.email;
            // Data de Registo
            const data = document.createElement("td");
            data.textContent = participante.dataRegisto;

            // Adicionar colunas
            linha.appendChild(primeiroNome);
            linha.appendChild(ultimoNome);
            linha.appendChild(email);
            linha.appendChild(data);

            tbody.appendChild(linha);

        });

    } catch (erro) {

        console.error("Erro ao carregar registos:", erro);

        txtTotalInscritos.textContent =
            "Não foi possível carregar as inscrições.";

        tbody.innerHTML = `
            <tr>
                <td colspan="4">
                    Ocorreu um erro ao consultar os registos.
                </td>
            </tr>
        `;

    }

}

carregarRegistos();
