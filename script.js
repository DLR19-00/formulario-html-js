// Función que valida el formulario
function validarFormulario() {

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let edad = document.getElementById("edad").value;
    let fecha = document.getElementById("fecha").value;
    let password = document.getElementById("password").value;
    let terminos = document.getElementById("terminos").checked;

    if (nombre === "") {
        alert("Falta el nombre");
        return;
    }

    if (correo === "") {
        alert("Falta el correo");
        return;
    }

    if (edad < 18 || edad > 100) {
        alert("Edad fuera de rango");
        return;
    }

    if (fecha === "") {
        alert("Falta la fecha");
        return;
    }

    if (password.length < 6) {
        alert("Contraseña muy corta");
        return;
    }

    if (!terminos) {
        alert("Acepta los términos");
        return;
    }

    alert("✅ Todo bien, registro enviado");
}
