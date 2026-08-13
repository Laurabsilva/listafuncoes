function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}
function verificarSituacao(media) {

    if (media >= 7) {
        return "Aprovado";
    } else {
        return "Reprovado"
    }
}
let media = calcularMedia(6,7);
let resultado = verificarSituacao(media);

console.log( "Média: " + media);
console.log("Situação: " + resultado);