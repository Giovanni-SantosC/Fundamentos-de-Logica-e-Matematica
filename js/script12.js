/* Faça um programa que receba três notas de um aluno e exiba a média aritmética.*/

let nota01 = parseFloat(prompt("Digite a primeira nota: "))
let nota02 = parseFloat(prompt("Digite a segunda nota: "))
let nota03 = parseFloat(prompt("Digite a terceira nota: "))

media = (nota01 + nota02 + nota03) / 3

console.log("a média aritmética das três notas é: " + media)