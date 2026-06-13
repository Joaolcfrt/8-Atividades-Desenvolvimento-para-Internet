function calcularCredito() {
    const saldoInput = document.getElementById('saldoMedio').value;
    const saldoMedio = parseFloat(saldoInput);
    
    if (isNaN(saldoMedio) || saldoMedio < 0) {
        alert("Por favor, insira um valor de saldo médio válido.");
        return;
    }
    
    let percentual = 0;
    let valorCredito = 0;
    
    if (saldoMedio >= 0 && saldoMedio <= 200) {
        percentual = 0;
    } else if (saldoMedio >= 201 && saldoMedio <= 400) {
        percentual = 20;
    } else if (saldoMedio >= 401 && saldoMedio <= 600) {
        percentual = 30;
    } else if (saldoMedio > 600) {
        percentual = 40;
    }
    
    valorCredito = saldoMedio * (percentual / 100);
    
    // Atualiza os dados na tela
    document.getElementById('resSaldo').innerText = "R$ " + saldoMedio.toFixed(2).replace('.', ',');
    document.getElementById('resPercentual').innerText = percentual + "%";
    document.getElementById('resCredito').innerText = "R$ " + valorCredito.toFixed(2).replace('.', ',');
    
    // Mostra o painel com estilo inline block
    document.getElementById('painelResultado').style.display = 'block';
}