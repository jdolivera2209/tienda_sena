document.addEventListener('DOMContentLoaded', () => {

    const buscador = document.getElementById('buscador');

    if (!buscador) return;

    const items = document.querySelectorAll('.producto-item');

    buscador.addEventListener('input', () => {

        const texto = buscador.value.toLowerCase();

        items.forEach(item => {

            const nombre =
                item.dataset.nombre.toLowerCase();

            if (nombre.includes(texto)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }

        });

    });

});