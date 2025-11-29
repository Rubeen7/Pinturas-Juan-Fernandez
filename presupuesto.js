// Manejar el envío del formulario
document.getElementById('presupuestoForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const form = e.target;
    const data = new FormData(form);
    const submitButton = form.querySelector('.btn-submit');
    const originalButtonText = submitButton.textContent;

    // Deshabilitar botón mientras se envía
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            alert('¡Gracias! Tu solicitud de presupuesto se ha enviado correctamente. Nos pondremos en contacto contigo pronto.');
            form.reset();
        } else {
            const errorData = await response.json();
            if (Object.hasOwn(errorData, 'errors')) {
                alert(errorData.errors.map(error => error.message).join(", "));
            } else {
                alert('Hubo un problema al enviar el formulario. Por favor, inténtalo de nuevo o contáctanos por teléfono.');
            }
        }
    } catch (error) {
        alert('Hubo un error de conexión. Por favor, inténtalo de nuevo más tarde.');
    } finally {
        // Restaurar botón
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
    }
});
