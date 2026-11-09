const txtTotalInscritos = document.getElementById('txtTotalInscritos');

const tabela = document.getElementById('registosTable');

document.getElementById('bttSair').addEventListener('click', function() {
    document.location.href = '../pages/login.html';
});

document.getElementById('bttExport').addEventListener('click', function() {
    //Converte a tabela para Excel
    const wb = XLSX.utils.table_to_book(tabela, { sheet: "Registos" });
    
    //Escreve e faz download do arquivo Excel
    XLSX.writeFile(wb, "registos.xlsx", { compression: true });
});