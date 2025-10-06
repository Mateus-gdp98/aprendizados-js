// Declare um array fora da função para armazenar os números
var numerosAdicionados = []

function adicionar() {
    var txtnum = document.getElementById('txtnum');
    var num = Number(txtnum.value);
    var res = document.getElementById('lista');

    // Verifica se o número já foi adicionado
    if (numerosAdicionados.includes(num)) {
        alert('Este número já foi adicionado');
    } else if (txtnum.value.length === 0 || num < 1 || num > 100) {
        alert('Número inválido ou campo vazio');
    } else {
        // Adiciona o novo número ao array
        numerosAdicionados.push(num);

        // Limpa o conteúdo atual do select
        res.innerHTML = "";

        // Preenche o select com todos os números no array
        for (var i = 0; i < numerosAdicionados.length; i++) {
            res.innerHTML += `<option>O valor ${numerosAdicionados[i]} foi adicionado</option>`;
        }
    }
}

function finalizar(){
    var txtnum = document.getElementById('txtnum')
    var num = Number(txtnum.value)
    var finalizar = document.querySelector('div#f')
    var maiorValor = Math.max(...numerosAdicionados)
    var menorValor = Math.min(...numerosAdicionados)
    var soma = Math.soma(...numerosAdicionados)

    if(txtnum.value.length == 0 || num < 1 || num > 100) {
        alert('Número inválido ou campo vazio')
    } else {
    finalizar.innerHTML = `Ao todo, temos ${numerosAdicionados.length} números adicionados<br>`
    finalizar.innerHTML += `O maior valor informado foi ${maiorValor}<br>`
    finalizar.innerHTML += `O menor valor informado foi ${menorValor}<br>`
    finalizar.innerHTML += `A soma dos valores é ${soma}<br>`
}
}
