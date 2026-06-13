let inputPeso = document.querySelector("#inputPeso");
let inputAltura = document.querySelector("#inputAltura");
let btCalcular = document.querySelector("#btCalcular");
let h3Resultado = document.querySelector("#h3Resultado");

function calcularIMC() {
    let peso = Number(inputPeso.value);
    let altura = Number(inputAltura.value);

    // calcular imc
    let imc = peso / (altura * altura);

    // arredondar para 2 casas decimais
    imc = imc.toFixed(2);

    // verificar classificacao
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau 1";
    } else if (imc < 40) {
        classificacao = "Obesidade grau 2";
    } else {
        classificacao = "Obesidade grau 3";
    }

    h3Resultado.innerHTML = "IMC: " + imc + "<br>Classificacao: " + classificacao;
}

btCalcular.onclick = function () {
    calcularIMC();
}
