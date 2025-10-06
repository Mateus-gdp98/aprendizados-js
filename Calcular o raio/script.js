function calcular() {
    var raio = document.getElementById('raio')
    var area = 3.1415 * Number(raio.value)**2
    var res = document.querySelector('div#res')
    res.innerHTML = `A área do círculo é ${area}`
}