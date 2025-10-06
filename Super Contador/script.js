function contar() {
    var inicio = document.getElementById('txtinicio')
    var fim = document.getElementById('txtfim')
    var passo = document.getElementById('txtpasso')
    var res = document.querySelector('div#res')

    if (inicio.value.length==0 || fim.value.length==0 || passo.value.length==0) {
        window.alert('[Erro] Faltam dados!')
        res.innerHTML = `Impossivel contar.`
    } else {
        res.innerHTML = `Contando: <br>`
        var i = Number(inicio.value)
        var f = Number(fim.value)
        var p = Number(passo.value)
        if(p <= 0) {
            alert('Passo inválido, considerando PASSO = 1')
            p=1
        }

        if(i < f) {

        //Contagem crescente
        //+= p quer dizer, o contador 'c' ele mais o 'p'

            for(var c = i;c <= f;c += p) {
                // Nesse caso o += acresenta ao que já estava no inner que era o contando
                // O \u é para acresentar um unicode e só funciona com a crase
                res.innerHTML += `${c} \u{1F449}`
            }
        } else {
            // Contagem decrescente
            for(var c = i;c >= f;c -= p) {
                res.innerHTML += `${c} \u{1F449}`
            }
        }
        res.innerHTML += `\u{1F3C1}`
    }
}