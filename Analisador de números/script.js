let num = document.querySelector('input#fnum')
let lista = document.querySelector('select#flista')
let res = document.querySelector('div#res')
let valores = []

/* Essa primeira função:
-Verifica se um número está entre 1 e 100 (inclusive).
-Retorna true se estiver dentro do intervalo, senão, retorna false
-Nesse caso o n é o nome parâmetro dado para ela.
*/
function isNumero(n) {
    if(Number(n)>=1 && Number(n) <=100) {
        return true
    } else {
        return false
    }
}

/* Essa segunda função:
-Verifica se um número n está presente na lista l.
-Utiliza o método indexOf para buscar o índice do número na lista. Se for diferente de -1 que é o valor em array para não existe, significa que o número está presente;
-Nesse caso o l é o nome parâmetro dado para ela.
*/

function inLista(n, l) {
    if(l.indexOf(Number(n)) != -1) {
        return true
    } else {
        return false
    }
}

/* Essa terceira função:
-Verifica se o valor no campo de input (num) é um número válido usando a função isNumero, e se não está na lista usando a função inLista;
*/

function adicionar() {
    if(isNumero(num.value) && !inLista(num.value, valores)) {
       valores.push(Number(num.value))
       // Crio uma variável que cria um elemento option dentro do select no html
       let item = document.createElement('option')

       //Altero o texto que está no elemento criado acima para pegar o valor do número digitado pelo usário
       item.text = `Valor ${num.value} adicionado`

        //Adiciono no option dentro do select que tem a variável lista o que foi criado acima na variável item
       lista.appendChild(item)
       res.innerHTML =''


    } else {
        window.alert('Valor inválido ou já encontrado na lista')
    }
    // Isso limpa o campo depois que o usuário digita o número e volta o cursor para o campo também
    num.value = ''
    num.focus()

}


function finalizar() {
    if(valores.length == 0) {
        window.alert('Adicione valores antes de finalziar')
    } else {
        let tot = valores.length
        var maiorValor = Math.max(...valores)
        var menorValor = Math.min(...valores)

        /* O comando acc é o acumulador que armazena a soma parcial
        e valor é cada elemento do array sendo adicionado ao acumulador
        O 0 nesse caso é o valor inicial do acumulador */

        var soma = valores.reduce((acc, valor) => acc + valor, 0);
        var media = valores.reduce((acc, valor) => acc + valor, 0) / valores.length

        res.innerHTML = ''
        res.innerHTML += `<p>Ao todo, temos ${tot} números cadastrados</p>`
        res.innerHTML += `<p>O menor valor é ${menorValor}</p>`
        res.innerHTML += `<p>O maior valor é ${maiorValor}</p>`
        res.innerHTML += `<p>A soma é ${soma}</p>`
        res.innerHTML += `<p>A média é ${media}</p>`

    }

}