function calcularPedido() {
    const codigo = parseInt(document.getElementById('codigoItem').value);
    const quantidade = parseInt(document.getElementById('quantidadeItem').value);

    if (isNaN(quantidade) || quantidade <= 0) {
        alert("Por favor, insira uma quantidade válida (maior que 0).");
        return;
    }

    let precoUnitario = 0;
    let nomeProduto = "";
    let codigoValido = true;

    switch(codigo) {
        case 100:
            nomeProduto = "Cachorro Quente";
            precoUnitario = 11.20;
            break;
        case 101:
            nomeProduto = "Bauru Simples";
            precoUnitario = 12.30;
            break;
        case 102:
            nomeProduto = "Bauru com Ovo";
            precoUnitario = 14.20;
            break;
        case 103:
            nomeProduto = "Hambúrguer";
            precoUnitario = 13.50;
            break;
        case 104:
            nomeProduto = "Cheeseburguer";
            precoUnitario = 15.30;
            break;
        case 105:
            nomeProduto = "Refrigerante";
            precoUnitario = 5.00;
            break;
        default:
            codigoValido = false;
            alert("Código de item inválido! Verifique a tabela do cardápio.");
            break;
    }

    if (codigoValido) {
        const totalPagar = precoUnitario * quantidade;
        document.getElementById('nomeItem').innerText = quantidade + "x " + nomeProduto;
        document.getElementById('valorPago').innerText = "Total: R$ " + totalPagar.toFixed(2).replace('.', ',');
        document.getElementById('painelTotal').style.display = 'block';
    }
}