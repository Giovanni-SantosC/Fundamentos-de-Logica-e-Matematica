/*Faça um programa que solicite ao usuário um valor em metros e exiba o mesmo valor em centímetros e milímetros. */

let metro = parseFloat(prompt("Digite o metros: "))
let centimetros = metro * 100
let milimetro = metro * 1000

console.log(`Sua medida em metro é ${metro}, Centímetros é ${centimetros} e em Milímetros é ${milimetro}`)