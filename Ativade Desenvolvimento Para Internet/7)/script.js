function calcularVenda() {
    // Pega o valor digitado e a opção selecionada
    const precoInput = document.getElementById('precoEtiqueta').value;
    const condicao = document.getElementById('condicaoPagamento').value;
    const precoOriginal = parseFloat(precoInput);
    
    // Validação básica do campo
    if (isNaN(precoOriginal) || precoOriginal <= 0) {
        alert("Por favor, insira um preço de etiqueta válido maior que zero.");
        return;
    }
    
    let valorFinal = 0;
    let textoModificacao = "";
    let eParcelado = false;
    
    // Aplica a regra da tabela do exercício com base na opção selecionada
    switch (condicao) {
        case 'a':
            valorFinal = precoOriginal * 0.90; // 10% de desconto
            textoModificacao = "-10% (Desconto)";
            break;
        case 'b':
            valorFinal = precoOriginal * 0.85; // 15% de desconto
            textoModificacao = "-15% (Desconto)";
            break;
        case 'c':
            valorFinal = precoOriginal; // Preço normal
            textoModificacao = "Preço Normal";
            eParcelado = true;
            break;
        case 'd':
            valorFinal = precoOriginal * 1.10; // 10% de juros
            textoModificacao = "+10% (Juros)";
            eParcelado = true;
            break;
        default:
            alert("Condição inválida.");
            return;
    }
    
    // Atualiza as informações básicas no painel de resultados
    document.getElementById('resOriginal').innerText = "R$ " + precoOriginal.toFixed(2).replace('.', ',');
    document.getElementById('resModificacao').innerText = textoModificacao;
    document.getElementById('resTotal').innerText = "R$ " + valorFinal.toFixed(2).replace('.', ',');
    
    // Se for uma das opções em 2x (c ou d), calcula e mostra o valor da parcela
    const rowParcelas = document.getElementById('rowParcelas');
    if (eParcelado) {
        const valorParcela = valorFinal / 2;
        document.getElementById('resParcelado').innerText = "2x de R$ " + valorParcela.toFixed(2).replace('.', ',');
        rowParcelas.style.display = 'flex'; // Exibe a linha da parcela
    } else {
        rowParcelas.style.display = 'none'; // Esconde se for à vista
    }
    
    // Torna o painel de resultados visível na tela
    document.getElementById('painelResultado').style.display = 'block';
}