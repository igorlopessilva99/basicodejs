const btn = document.querySelector("#btn")

function divisao () {
    let primeiroValor = Number(prompt("digite o primeiro valor"))
    let segundoValor = Number(prompt("digite o segundo valor"))
    let divisao = primeiroValor / segundoValor
    alert(divisao)
}

btn.addEventListener("click", divisao)


