/* Crie um programa que leia o nome e a idade de três pessoas e exiba a média das idades. */

let nome01 = prompt("Digite o nome da primeira pessoa: ")
let idade01 = parseInt(prompt("Digite a idade da primeira pessoa: "))
let nome02 = prompt("Digite o nome da segunda pessoa: ")
let idade02 = parseInt(prompt("Digite a idade da segunda pessoa: "))
let nome03 = prompt("Digite o nome da terceira pessoa: ")
let idade03 = parseInt(prompt("Digite a idade da terceira pessoa: "))

let mediaIdade = (idade01 + idade02 + idade03) / 3

console.log(`A média das três idades digitas é ${mediaIdade}`)