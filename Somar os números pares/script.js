function somar() {
    let num = document.getElementById('txtnum')
    let res = document.querySelector('div#res')
    let n = Number(txtnum.value)
    
    if (n > 0) {
        // Inicializa a variável para armazenar a soma dos números pares
        let somaPares = 0;
        // Utiliza um loop for para calcular a soma dos números pares até N
        for (let i = 1; i <= n; i++) {
            if (i % 2 === 0) {
                somaPares += i;
        // Exibe o resultado
            res.innerHTML = `A soma dos números pares até ${n} é: ${somaPares}`
        } else {
                res.innerHTML = "Por favor, insira um número positivo."
            }
        }
    }
}
