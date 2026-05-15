document.getElementById("formularioRango").addEventListener("submit", function(event) {
    // Evitamos que la página se recargue automáticamente
    event.preventDefault();

    // Capturamos los datos del formulario de forma automática
    const datosFormulario = new FormData(this);

    // Enviamos los datos al archivo PHP usando fetch
    fetch("procesar.php", {
        method: "POST",
        body: datosFormulario
    })
    .then(respuesta => respuesta.text()) // Convertimos la respuesta de PHP a texto
    .then(resultadoTexto => {
        // Pintamos el resultado en nuestro párrafo del HTML
        document.getElementById("txtMensaje").innerHTML = resultadoTexto;
    })
    .catch(error => {
        console.error("Error al procesar:", error);
        document.getElementById("txtMensaje").innerHTML = "❌ Hubo un error en el servidor";
    });
});