/* Crie um programa que leia a base e a altura de um triângulo e exiba a sua área. */

let base = parseFloat(prompt("Digite a base do triângulo: "))
let altura = parseFloat(prompt("Digite a altura do triângulo: "))

let area = base * altura / 2

console.log("A área do seu triângulo é: " + area)