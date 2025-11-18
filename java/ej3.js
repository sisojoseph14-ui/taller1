function calcPendiente() {
    let x1 = parseFloat(document.getElementById("x1").value);
    let y1 = parseFloat(document.getElementById("y1").value);
    let x2 = parseFloat(document.getElementById("x2").value);
    let y2 = parseFloat(document.getElementById("y2").value);

    if (x2 - x1 === 0) {
        document.getElementById("resultado").innerText =
            "La pendiente es indefinida (división entre 0)";
        return;
    }

    let m = (y2 - y1) / (x2 - x1);

    document.getElementById("resultado").innerHTML =
        "Pendiente m = " + m;
}
