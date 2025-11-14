/* Crie um programa que leia o peso e a altura de uma pessoa e exiba o seu Índice de Massa Corporal (IMC). */

let peso = parseFloat(prompt("Digite o seu peso: "))

let altura = parseFloat(prompt("Digite sua altura: "))

let imc = peso / (altura * altura)

console.log("O seu IMC é: " + imc)