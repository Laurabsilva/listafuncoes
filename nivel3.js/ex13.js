function verificarPar(numero) {

    if (numero % 2 === 0) {
        return "Par";
    } else {
        return "Ímpar";
    }
}
console.log(verificarPar(4));
console.log(verificarPar(5));