// A forma correta de selecionar um elemento pelo ID (#) ou Classe (.)
const btnSoma = document.querySelector("#somar");
const btnSubtracao = document.querySelector("#subtracao");
const btnMultiplicacao = document.querySelector("#multiplicacao");
const btnDivisao = document.querySelector("#dividir"); // Corrigido para o ID do botão '/'
const inputPrimeiroValor = document.querySelector("#primeiroNumero"); // CORREÇÃO: Faltava o '#' para ID
const inputSegundoValor = document.querySelector("#segundoNumero");   // CORREÇÃO: Faltava o '#' para ID
const divRes = document.querySelector("#resultado"); // Usando '#resultado' conforme a sugestão de correção do HTML

// ----------------------------------------------------------------------

/**
 * Função genérica para realizar a operação e exibir o resultado.
 * @param {string} operacao - A operação a ser realizada ('+', '-', '*', '/').
 */
function calcular(operacao) {
    // 1. Converte os valores dos inputs para números (Float para aceitar decimais)
    const num1 = parseFloat(inputPrimeiroValor.value) || 0;
    const num2 = parseFloat(inputSegundoValor.value) || 0;
    let resultado;

    // 2. Realiza a operação
    switch (operacao) {
        case '+':
            resultado = num1 + num2;
            break;
        case '-':
            resultado = num1 - num2;
            break;
        case '*':
            resultado = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                divRes.innerText = "Erro: Divisão por zero!";
                return; // Encerra a função se for divisão por zero
            }
            resultado = num1 / num2;
            break;
        default:
            resultado = "Operação inválida";
    }

    // 3. Exibe o resultado na div
    divRes.innerText = resultado;
}

// ----------------------------------------------------------------------

// 4. Adiciona os ouvintes de evento aos botões
btnSoma.addEventListener('click', () => calcular('+'));
btnSubtracao.addEventListener('click', () => calcular('-'));
btnMultiplicacao.addEventListener('click', () => calcular('*'));
btnDivisao.addEventListener('click', () => calcular('/'));



/* const btn = document.querySelector("#btn") */

/* function somar () {
    let primeiroValor = Number(prompt("digite o primeiro valor"))
    let segundoValor = Number(prompt("digite o segundo valor"))
    let somar = primeiroValor + segundoValor
    alert(somar) 
}

/* btn.addEventListener("click", somar)
 */





/* let a = Number(prompt("Digite um numero")) /* 7 */
/* let b = Number(prompt("Digite um numero")) /* 3 */

/* function soma (a,b) {
    return a + b 
}
 */ 


/* console.log(soma(a, b)) */


/* let somaValores = soma(5,3)  */
/* console.log(soma(5,3))
console.log(soma(5,23))
console.log(soma(53,23)) */