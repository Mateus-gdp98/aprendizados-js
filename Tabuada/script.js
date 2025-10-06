function gerar() {
    var txtnum = document.getElementById('txtnum');
    var num = Number(txtnum.value);
    var res = document.getElementById('lista');

    if (txtnum.value.length == 0) {
        alert('[ERRO] Digite algum valor');
    } else {
        res.innerHTML = ''; // Limpa o conteúdo anterior, se houver

        for (var c = 1; c <= 10; c++) {
            // Nesse loop, o c que ta começando em 1 vai ser repetido até 10
            // Cada resultado dessas repetições vão ser multiplicadas pelo valor inserido
            // Depois que faz isso, ele cria um option para cada um no html

            var resultado = c * num;
            res.innerHTML += `<option>${num} x ${c} = ${resultado}</option>`;
        }
    }
}
