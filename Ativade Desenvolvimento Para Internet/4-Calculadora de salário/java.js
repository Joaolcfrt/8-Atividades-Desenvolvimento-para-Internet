let inputSalario = document.querySelector("#inputSalario");
let inputCodigo = document.querySelector("#inputCodigo");
let btCalcular = document.querySelector("#btCalcular");
let h3Resultado = document.querySelector("#h3Resultado");

function calcularSalario() {
    let salario = Number(inputSalario.value);
    let codigo = Number(inputCodigo.value);

    let percentual = 0;
    let cargo = "";

    // verificar cargo pelo codigo
    if (codigo == 101) {
        cargo = "Gerente";
        percentual = 10;
    } else if (codigo == 102) {
        cargo = "Engenheiro";
        percentual = 20;
    } else if (codigo == 103) {
        cargo = "Tecnico";
        percentual = 30;
    } else {
        cargo = "Cargo nao encontrado";
        percentual = 40;
    }

    let aumento = salario * (percentual / 100);
    let novoSalario = salario + aumento;
    let diferenca = novoSalario - salario;

    h3Resultado.innerHTML = "Cargo: " + cargo + "<br>" +
        "Percentual de aumento: " + percentual + "%<br>" +
        "Salario antigo: R$ " + salario.toFixed(2) + "<br>" +
        "Novo salario: R$ " + novoSalario.toFixed(2) + "<br>" +
        "Diferenca: R$ " + diferenca.toFixed(2);
}

btCalcular.onclick = function () {
    calcularSalario();
}
