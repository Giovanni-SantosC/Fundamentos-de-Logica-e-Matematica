/* Escreva um programa que leia o nome de um produto e o seu preço, e exiba uma mensagem informando o nome do produto e o preço com 10% de desconto. */


let nomeProduto = prompt("Digite o nome do produto: ")

let precoProduto = parseFloat(prompt("Digite o valor desse produto: "))

let desconto = precoProduto * (10 / 100)

console.log("Produto: " + nomeProduto + " Preço do Produto: " + precoProduto + " com desconto fica " + (precoProduto - desconto))