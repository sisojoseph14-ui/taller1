function verClima() {
    const t = parseFloat(document.getElementById("temp").value);
    const h = parseFloat(document.getElementById("hum").value);
    let mensaje = "";

    if (t <= 10) {
        mensaje = "Clima frío";
    }
    else if (t > 10 && t <= 25 && h < 60) {
        mensaje = "Clima templado y seco";
    } 
    else if (t >= 10 && t <= 25 && h >= 60) {
        mensaje = "Clima templado y húmedo";
    } 
    else if (t >= 26 && t <= 35) {
        mensaje = "Clima cálido";
    } 
    else if (t > 35 && t< 75) {
        mensaje = "Clima caluroso extremo, mantente hidratado";
    } 
    else {
        mensaje = "Valores fuera de rango, verifica los datos";
    }

    document.getElementById("resultado").innerText = mensaje;
}
