// Creamos los inputs (Deduzco por el enunciado que querias que lo crearamos desde JS)

const inputName = document.createElement('input');
inputName.type = 'text';
inputName.placeholder = 'Nombre';
document.body.appendChild(inputName);

const inputSurname = document.createElement('input');
inputSurname.type = 'text';
inputSurname.placeholder = 'Apellido';
document.body.appendChild(inputSurname);

const inputAdd = document.createElement('button');
inputAdd.innerText = 'Agregar';
document.body.appendChild(inputAdd);

const inputRemove = document.createElement('button');
inputRemove.innerText = 'Eliminar';
document.body.appendChild(inputRemove);

// Creamos un div para mostrar los errores

const errorDiv = document.createElement('div');
errorDiv.style.color = 'red';
document.body.appendChild(errorDiv);

// Creamos la tabla

const table = document.createElement('table');
const thead = document.createElement('thead');
const headerRow = document.createElement('tr');

const thName = document.createElement('th');
thName.innerText = 'Nombre';
headerRow.appendChild(thName);

const thSurname = document.createElement('th');
thSurname.innerText = 'Apellido';
headerRow.appendChild(thSurname);

thead.appendChild(headerRow);
table.appendChild(thead);
const tbody = document.createElement('tbody');
table.appendChild(tbody);
document.body.appendChild(table);

// Creamos funcion auxiliar para devolver la fila de una persona si existe

function getPersonRow(name, surname) {
    for (let row of tbody.querySelectorAll('tr')) {
        const cells = row.querySelectorAll('td');
        if (cells[0].innerText === name && cells[1].innerText === surname) {
            return row; // Devolvemos la fila
        }
    }
    return null;
}

// Añadir

inputAdd.onclick = () => {
    errorDiv.innerText = '';

    const name = inputName.value.trim();
    const surname = inputSurname.value.trim();

    if (!name || !surname) {
        errorDiv.innerText = 'Por favor, complete ambos campos.';
        return;
    }

    if (getPersonRow(name, surname)) {
        errorDiv.innerText = 'La persona ya existe.';
        return;
    }

    const row = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.innerText = name;
    row.appendChild(tdName);
    const tdSurname = document.createElement('td');
    tdSurname.innerText = surname;
    row.appendChild(tdSurname);
    tbody.appendChild(row);
}

// Eliminar

inputRemove.onclick = () => {
    errorDiv.innerText = '';

    const name = inputName.value.trim();
    const surname = inputSurname.value.trim();

    if (!name || !surname) {
        errorDiv.innerText = 'Por favor, complete ambos campos.';
        return;
    }

    const row = getPersonRow(name, surname);

    if (!row) {
        errorDiv.innerText = 'La persona no existe.';
        return;
    }

    tbody.removeChild(row);
};