function calcularSalario() {
    // Captura os valores selecionados e digitados
    const nivel = document.getElementById('nivelProfessor').value;
    const qtdAulaInput = document.getElementById('quantidadeHoras').value;
    const qtdAula = parseInt(qtdAulaInput);
    
    // Validação para garantir que horas válidas foram digitadas
    if (isNaN(qtdAula) || qtdAula <= 0) {
        alert("Por favor, insira uma quantidade de horas/aula válida (maior que zero).");
        return;
    }
    
    let valorHoraAula = 0;
    
    // Define o preço da hora com base no nível usando a estrutura condicional
    switch (nivel) {
        case '1':
            valorHoraAula = 12.00;
            break;
        case '2':
            valorHoraAula = 17.00;
            break;
        case '3':
            valorHoraAula = 25.00;
            break;
        default:
            alert("Nível inválido.");
            return;
    }
    
    // Executa a fórmula exata exigida pelo exercício: sal = valorHoraAula * qtdAula * 4.5
    const salarioFinal = valorHoraAula * qtdAula * 4.5;
    
    // Atualiza os dados na tela formatando como moeda brasileira
    document.getElementById('resValorHora').innerText = "R$ " + valorHoraAula.toFixed(2).replace('.', ',');
    document.getElementById('resHoras').innerText = qtdAula + " hrs/semana";
    document.getElementById('resSalario').innerText = "R$ " + salarioFinal.toFixed(2).replace('.', ',');
    
    // Torna o painel visível na tela mudando o display do CSS
    document.getElementById('painelResultado').style.display = 'block';
}