const API_URL = 'http://localhost:3000/api/tasks';

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const getBtn = document.getElementById('getBtn');
const taskList = document.getElementById('taskList');
const consoleOutput = document.getElementById('consoleOutput');

function logToConsole(method, url, status, body) {
    const timestamp = new Date().toLocaleTimeString();
    let logMsg = `\n[${timestamp}] 🚀 ${method} ${url}\n`;
    logMsg += `     Status: ${status}\n`;
    logMsg += `     Response Body: ${JSON.stringify(body, null, 2)}\n`;
    
    if (consoleOutput.textContent === "Esperando solicitudes...") {
        consoleOutput.textContent = "";
    }
    
    consoleOutput.textContent = logMsg + consoleOutput.textContent;
}

function renderTasks(tasks) {
    taskList.innerHTML = '';
    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-msg">No hay tareas aún. Añade una con POST.</li>';
        return;
    }
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><strong>#${task.id}</strong> - ${task.title}</span>
            <span style="font-size: 0.8rem; color: #94a3b8;">${new Date(task.createdAt).toLocaleTimeString()}</span>
        `;
        taskList.appendChild(li);
    });
}

// Ejercicio: Petición GET
getBtn.addEventListener('click', async () => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        logToConsole('GET', API_URL, response.status, data);
        
        if (response.ok) {
            renderTasks(data.data);
        }
    } catch (error) {
        logToConsole('GET', API_URL, 'ERROR', { message: error.message });
    }
});

// Ejercicio: Petición POST
addBtn.addEventListener('click', async () => {
    const title = taskInput.value.trim();
    if (!title) {
        alert("Por favor, escribe una tarea.");
        return;
    }

    try {
        const payload = { title };
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        
        const data = await response.json();
        
        logToConsole('POST', API_URL, response.status, data);
        
        if (response.ok) {
            taskInput.value = '';
            // Después de crear exitosamente, volvemos a obtener la lista
            getBtn.click();
        }
    } catch (error) {
        logToConsole('POST', API_URL, 'ERROR', { message: error.message });
    }
});

// Cargar tareas inicialmente si el servidor está levantado
window.addEventListener('DOMContentLoaded', () => {
    // getBtn.click();
});
