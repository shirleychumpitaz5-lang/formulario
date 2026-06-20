document.getElementById("miFormulario").addEventListener("submit", function(event){

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let edad = document.getElementById("edad").value.trim();
    let direccion = document.getElementById("direccion").value.trim();
    let fechaNacimiento = document.getElementById("fechaNacimiento").value;
    let genero = document.getElementById("genero").value;
    let ciudad = document.getElementById("ciudad").value.trim();
    let pais = document.getElementById("pais").value.trim();
    let estadoCivil = document.getElementById("estadoCivil").value;
    let ocupacion = document.getElementById("ocupacion").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let telefono = document.getElementById("telefono").value.trim();

    let mensaje = document.getElementById("mensaje");

    if(
        nombre === "" ||
        apellido === "" ||
        edad === "" ||
        direccion === "" ||
        fechaNacimiento === "" ||
        genero === "" ||
        ciudad === "" ||
        pais === "" ||
        estadoCivil === "" ||
        ocupacion === "" ||
        correo === "" ||
        telefono === ""
    ){
        mensaje.innerHTML = "⚠️ Todos los campos son obligatorios.";
        mensaje.style.color = "red";
        return;
    }

    if(!/^\d{9}$/.test(telefono)){
        mensaje.innerHTML = "⚠️ El teléfono debe contener exactamente 9 números.";
        mensaje.style.color = "red";
        return;
    }

    mensaje.innerHTML = "✅ Formulario enviado correctamente.";
    mensaje.style.color = "green";

    document.getElementById("miFormulario").reset();
});