document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('miFormulario');
    const container = document.getElementById('contenedorComentarios');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const comentario = document.getElementById('comentario').value;

        if (nombre && comentario) {
            // Crear el bloque del comentario
            const div = document.createElement('div');
            div.className = 'user-comment';
            div.innerHTML = `<strong>${nombre}:</strong> <p>${comentario}</p>`;

            // Agregarlo a la lista
            container.prepend(div);

            // Limpiar el formulario
            form.reset();
        }
    });
});