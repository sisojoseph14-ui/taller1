function calcEntrada() {
    const edad = parseInt(document.getElementById("edad").value);
    let precio = "";

    if (edad >= 1 && edad < 4) precio = "Gratis";
    else if (edad >= 4 && edad <= 8) precio = "$2";
    else if (edad >= 9 && edad <= 16) precio = "$5";
    else if (edad >= 17 && edad <= 35) precio = "$7";
    else if (edad > 35) precio = "$10";
    else precio = "Edad no válida";

    document.getElementById("resultado").innerText =
        "Costo de entrada: " + precio;
}
