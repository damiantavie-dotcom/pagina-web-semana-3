script.js
// Selección de elementos del DOM
const formulario = document.getElementById('formulario');
const mensajeResultado = document.getElementById('mensajeResultado');
const btnEnviar = document.getElementById('btnEnviar');

// Expresión regular para validar email (como mencionaste en el informe)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Simulación de envío de datos mediante una Promesa
 * Cumple con el requisito de sección dinámica y lógica asíncrona.
 */
function enviarDatosSimulados() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const exito = Math.random() > 0.2; // 80% de probabilidad de éxito
            if (exito) {
                resolve("¡Tu mensaje ha sido enviado con éxito!");
            } else {
                reject("Error de conexión con el servidor (500).");
            }
        }, 2000); // Retraso de 2 segundos para simular carga
    });
}

// Evento de envío del formulario
formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const nombre = document.getElementById('campoNombre').value;
    const email = document.getElementById('campoEmail').value;

    // Validación de email
    if (!emailRegex.test(email)) {
        mensajeResultado.textContent = "Por favor, introduce un correo válido.";
        mensajeResultado.style.color = "orange";
        return;
    }

    // Estado de carga
    btnEnviar.disabled = true;
    mensajeResultado.textContent = "Enviando datos de NovaWeb...";
    mensajeResultado.style.color = "blue";

    try {
        const respuesta = await enviarDatosSimulados();
        
        // Respuesta de éxito
        mensajeResultado.style.color = "green";
        mensajeResultado.textContent = `Gracias ${nombre}. ${respuesta}`;
        formulario.reset(); // Limpiar campos
    } catch (error) {
        // Respuesta de error
        mensajeResultado.style.color = "red";
        mensajeResultado.textContent = error;
    } finally {
        // Habilitar botón y limpiar mensaje tras 5 segundos
        btnEnviar.disabled = false;
        setTimeout(() => {
            mensajeResultado.textContent = "";
        }, 5000);
    }
});