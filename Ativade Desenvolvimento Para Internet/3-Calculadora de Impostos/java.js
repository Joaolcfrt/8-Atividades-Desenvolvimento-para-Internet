let inputAno = document.querySelector("#inputAno");
let inputValor = document.querySelector("#inputValor");
let btCalcular = document.querySelector("#btCalcular");
let h3Resultado = document.querySelector("#h3Resultado");

function calcularImposto() {
    let ano = Number(inputAno.value);
    let valor = Number(inputValor.value);

    let taxa = 0;
    let imposto = 0;

    // verificar taxa pelo ano
    if (ano < 1990) {
        taxa = 1;
        imposto = valor * (1 / 100);
    } else {
        taxa = 1.5;
        imposto = valor * (1.5 / 100);
    }

    h3Resultado.innerHTML = "Ano: " + ano + "<br>" +
        "Valor do carro: R$ " + valor + "<br>" +
        "Taxa aplicada: " + taxa + "%<br>" +
        "Imposto a pagar: R$ " + imposto.toFixed(2);
}

btCalcular.onclick = function () {
    calcularImposto();
}
