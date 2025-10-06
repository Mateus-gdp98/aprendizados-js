function calcular() {
    var res = document.getElementById('res');
    var txttemp = document.getElementById('temp');
    var ftemp = document.getElementsByName('radtemp');
    var temp = Number(txttemp.value);

    if (ftemp[0].checked) {
        // Fahrenheit para Celsius
        var res1 = ((temp - 32) * 5/9).toFixed(2);
        res.innerHTML = `${temp}°F convertido em Celsius é ${res1}°C`;
    } else if (ftemp[1].checked) {
        // Celsius para Fahrenheit
        var res2 = ((temp * 9/5) + 32).toFixed(2);
        res.innerHTML = `${temp}°C convertido em Fahrenheit é ${res2}°F`;
    }
}
