function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.querySelector('div#res')

    //O lenght é para contar os caracteres, ou seja, se não digitar nada, apresenta erro.
    if(fano.value.length == 0 || fano.value > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else {
        // Os dois 'radio' de opção do sexo, tem que ter o mesmo nome
        var fsex = document.getElementsByName('radsex')
        // Pegando o valor digitado e subtraindo com o ano atual, lembrando que o Number é para converter o valor digitado em número
        var idade = ano - Number(fano.value)
        var genero = ''
        // Cria um elemento de imagem
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        

        // Verifica se o radio marcado foi o primeiro (0)
        if(fsex[0].checked) {
            genero = 'Homem'
            if (idade >=0 && idade <10) {
                // Criança
                img.setAttribute('src', 'bebe_masculino.png')
            } else if (idade < 21) {
                // Jovem
                img.setAttribute('src', 'jovem_masculino.png')
            } else if (idade < 50) {
                // Adulto
                img.setAttribute('src', 'jovem_masculino.png')
            } else {
                // Idoso
                img.setAttribute('src', 'idoso_masculino.png')
            }
        } else if (fsex[1].checked) {
            genero = 'Mulher'
            if (idade >=0 && idade <10) {
                // Criança
                img.setAttribute('src', 'bebe_feminino.png')
            } else if (idade < 21) {
                // Jovem
                img.setAttribute('src', 'jovem_feminino.png')
            } else if (idade < 50) {
                // Adulto
                img.setAttribute('src', 'jovem_feminino.png')
            } else {
                // Idoso
                img.setAttribute('src', 'idoso_feminino.png')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos`
        //Adicionando um elemento depois do inner
        res.appendChild(img)
    }
}