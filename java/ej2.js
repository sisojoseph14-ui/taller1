function verCategoria() {
    const codigo = document.getElementById("codigo").value.trim();
    let mensaje = "";

    if (!/^\d+$/.test(codigo)) {
        document.getElementById("resultado").innerText = "Categoría: Código inválido";
        return;
    }
    if (codigo.length === 3 && [...codigo].every(num => num % 2 === 0)) {
        mensaje = "Director General";
    }
    else if (codigo.length === 2 && [...codigo].every(num => num % 2 === 0)) {
        mensaje = "Directivo";
    }
    else if (codigo.length === 1 && parseInt(codigo) % 2 !== 0) {
        mensaje = "Seguridad";
    }
    else {
        mensaje = "Código inválido";
    }
    document.getElementById("resultado").innerText = "Categoría: " + mensaje;
}
