"use strict";

//función para añadir tarea
function addTask() {
    const input = document.getElementById("taskInput"); //Obtiene el elemento input por su id
    const taskText = input.value.trim(); //Obtiene el valor del input y elimina espacios en blanco al inicio y al final

    if (taskText === "") {
        alert("Agrega una tarea."); //Si el espacio esta vacío, muestra una alerta
        return;
    }

    const li = document.createElement("li"); //Crea un elemento li
    li.innerHTML = ` 
    <span onclick ="completeTask(this)">${taskText}</span> 
    <div className = "task-buttons"> 
        <button onclick="deleteTask(this)">Delete</button> 
        <button onclick="editTask(this)">Edit</button> 
    </div>
    `;
    document.getElementById("taskList").appendChild(li); //appendChild añade el elemento li al final de la lista ul con id taskList

    input.value = ""; // Limpiar el campo de entrada después de añadir la tarea
}

//función para eliminar tarea
function deleteTask(button) { //Recibe el botón que se ha presionado
    button.closest("li").remove(); //Busca el elemento li más cercano y lo elimina
}

//función para marcar tarea como completada
function completeTask(span) { //Recibe el span que se ha presionado
    span.classList.toggle("task-completed"); //Habla al css para que aplique el estilo
}

//función para editar tarea
function editTask(button) {
    const li = button.closest("li"); //Busca el elemento li más cercano
    let span = li.querySelector("span"); //usamos let porque el valor de span puede cambiar más adelante
    const input = li.querySelector("input"); //se crea una constante input que con querySelector busca el elemento input dentro del li
    
    if (input) {
        const newTask = input.value.trim(); //Obtiene el nuevo valor del input y con trim elimina espacios en blanco al inicio y al final
        if (newTask === "") {
            alert("La tarea no puede estar vacía."); //Si el nuevo valor está vacío, muestra una alerta
            return;
        }

        span = document.createElement("span"); //Crea un nuevo elemento span porque el anterior fue reemplazado por un input
        span.textContent = newTask; //Actualiza el texto del span con el nuevo valor
        span.setAttribute("onclick", "completeTask(this)"); //Vuelve a asignar el evento onclick al span
        input.replaceWith(span); //Reemplaza el input con el span porque se ha terminado de editar
        button.textContent = "Edit"; //Cambiamos el texto del botón a "Edit"
        return;
    }

    const editInput = document.createElement("input"); //Crea un elemento input
    editInput.type = "text"; //Establece el tipo de input como texto
    editInput.value = span.textContent; //Establece el valor del input con el texto actual del span
    editInput.className = "input-edit"; //Asigna una clase al input para poder darle estilo
    
    span.replaceWith(editInput); //Reemplaza el span con el input

    button.textContent = "Save"; //Cambiamos el texto del botón a "Save"
    

    editInput.focus(); //Vuelve a establecer el campo visual de la persona en el input
}
