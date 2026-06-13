let inputX = document.querySelector("#inputX");
let inputY = document.querySelector("#inputY");
let inputZ = document.querySelector("#inputZ");
let btVerificar = document.querySelector("#btVerificar");
let h3Resultado = document.querySelector("#h3Resultado");

function verificarTriangulo() {
    let x = Number(inputX.value);
    let y = Number(inputY.value);
    let z = Number(inputZ.value);

    // verificar se forma triangulo
    if (x < y + z && y < x + z && z < x + y) {

        // verificar tipo do triangulo
        if (x == y && y == z) {
            h3Resultado.innerHTML = "E um triangulo Equilatero!";
        } else if (x == y || y == z || x == z) {
            h3Resultado.innerHTML = "E um triangulo Isosceles!";
        } else {
            h3Resultado.innerHTML = "E um triangulo Escaleno!";
        }

    } else {
        h3Resultado.innerHTML = "Esses valores NAO formam um triangulo!";
    }
}

btVerificar.onclick = function () {
    verificarTriangulo();
}
