const btn = document.querySelector("#btn")

function subtracao () {
    let primeiroValor = Number(prompt("digite o primeiro valor"))
    let segundoValor = Number(prompt("digite o segundo valor"))
    let subtracao = primeiroValor - segundoValor
    alert(subtracao)
}

btn.addEventListener("click", subtracao)

