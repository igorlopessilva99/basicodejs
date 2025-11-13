const btn = document.querySelector("#btn")

function multiplicacao () {
    let primeiroValor = Number(prompt("digite o primeiro valor"))
    let segundoValor = Number(prompt("digite o segundo valor"))
    let multiplicacao = primeiroValor * segundoValor
    alert(multiplicacao)
}

btn.addEventListener("click", multiplicacao)


