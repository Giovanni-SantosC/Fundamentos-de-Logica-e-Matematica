/*  Escreva um programa que leia a base e a altura de um triângulo e exiba o valor da hipotenusa. */

let base = parseFloat(prompt("Digite a base do seu triângulo: "))
let altura = parseFloat(prompt("Digite a altura do seu triângulo: "))

let somaQuadrados = Math.pow(base, 2) + Math.pow(altura , 2)
let hipotenusa = Math.sqrt(somaQuadrados)

console.log(`A sua base é ${base}`)
console.log(`A sua altura é ${altura}`)
console.log(`A sua hipotenusa é ${hipotenusa}`)