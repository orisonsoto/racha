'use strict';

function mensajeImport(status, cuerpo) {
    if (status === 200) {
        return `Importacion correcta: ${cuerpo.total} habitos`;
    }
    return `Error al importar: ${cuerpo.error}`;
}

function engancharUi(doc, fetchFn) {
    const archivo = doc.getElementById('importar-archivo');
    const mensaje = doc.getElementById('importar-mensaje');
    const boton = doc.getElementById('importar');
    if (boton) boton.addEventListener('click', () => archivo.click());
    archivo.addEventListener('change', async () => {
        const texto = await archivo.files[0].text();
        const res = await fetchFn('/api/import', { method: 'POST', body: texto });
        mensaje.textContent = mensajeImport(res.status, await res.json());
    });
}

if (typeof document !== 'undefined') engancharUi(document, fetch);
if (typeof module !== 'undefined') module.exports = { mensajeImport, engancharUi };
