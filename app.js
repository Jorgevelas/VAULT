// Datos iniciales inspirados en control de documentos de ingeniería aeroespacial (SpaceX)
let documents = JSON.parse(localStorage.getItem('vaultDocs')) || [
    { id: "DOC-8921", name: "Especificación Propulsor Raptor v3", author: "Ingeniería Mecánica", status: "Aprobado" },
    { id: "DOC-4412", name: "Protocolo de Seguridad Térmica", author: "Seguridad Industrial", status: "Revisión" },
    { id: "DOC-1029", name: "Matriz de Costos de Aleación", author: "Finanzas y Adquisiciones", status: "Archivado" }
];

function save() {
    localStorage.setItem('vaultDocs', JSON.stringify(documents));
    render();
}

function render() {
    const list = document.getElementById('docList');
    list.innerHTML = '';

    documents.forEach((doc, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><code style="color: #fff;">${doc.id}</code></td>
            <td style="color: #fff; font-weight: 500;">${doc.name}</td>
            <td>${doc.author}</td>
            <td><span class="status-badge">${doc.status}</span></td>
            <td><button class="btn-delete" onclick="deleteDoc(${index})">Revocar</button></td>
        `;
        list.appendChild(tr);
    });
}

function deleteDoc(index) {
    documents.splice(index, 1);
    save();
}

// Lógica CRUD: Crear nuevo registro de documento
document.getElementById('addDocBtn').addEventListener('click', () => {
    const nameInput = document.getElementById('docName');
    const authorInput = document.getElementById('docAuthor');

    if (nameInput.value && authorInput.value) {
        const newId = "DOC-" + Math.floor(1000 + Math.random() * 9000);
        documents.push({
            id: newId,
            name: nameInput.value,
            author: authorInput.value,
            status: "Pendiente"
        });
        nameInput.value = '';
        authorInput.value = '';
        save();
    }
});

render();