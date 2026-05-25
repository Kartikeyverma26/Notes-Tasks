let todoList = JSON.parse(localStorage.getItem('todoList')) || [];
let todoListhtml = '';
console.log(todoList);

function addTodo() {
    const inputNameElement = document.querySelector('.js-name-input');
    let name = inputNameElement.value;
    const inputDateElement = document.querySelector('.js-date-input');
    let date = inputDateElement.value;
    const inputTimeElement = document.querySelector('.js-time-input');
    let time = inputTimeElement.value;

    if (!name || !date || !time) {
        alert('Please fill in all fields: task, date, and time.');
        return;
    }

    todoList.push({ name, date, time });
    localStorage.setItem('todoList', JSON.stringify(todoList));

    inputNameElement.value = '';
    inputDateElement.value = '';
    inputTimeElement.value = '';

    updateTodoList();
}

function deleteTodo(index) {
    todoList.splice(index, 1);
    localStorage.setItem('todoList', JSON.stringify(todoList));
    updateTodoList();
}

function editTodo(index) {
    let inputNameElement = document.querySelector('.js-name-input');
    let inputDateElement = document.querySelector('.js-date-input');
    let inputTimeElement = document.querySelector('.js-time-input');

    inputNameElement.value = todoList[index].name;
    inputDateElement.value = todoList[index].date;
    inputTimeElement.value = todoList[index].time;

    const addButton = document.querySelector('.js-add-button');
    addButton.innerHTML = 'Update';
    addButton.onclick = function () {
        updateTodo(index);
    };
}

function updateTodoList() {
    const addElement = document.querySelector('.js-add-html');
    todoListhtml = '';

    for (let i = 0; i < todoList.length; i++) {
        todoListhtml += `
            <div class="small-container">${todoList[i].name}</div>
            <div class="small-container">${todoList[i].date} ${todoList[i].time}</div>
            <button class="js-delete-button" onclick="deleteTodo(${i});">
                <img src="assets/delete-icon.png" alt="Delete" width="16" height="16">Delete
            </button>
            <button class="js-edit-button" onclick="editTodo(${i});">
                <img src="assets/edit-icon.png" alt="Edit" width="16" height="16">Edit
            </button>
        `;
    }

    addElement.innerHTML = todoListhtml;
}

function updateTodo(index) {
    const inputNameElement = document.querySelector('.js-name-input');
    const inputDateElement = document.querySelector('.js-date-input');
    const inputTimeElement = document.querySelector('.js-time-input');

    if (!inputNameElement.value || !inputDateElement.value || !inputTimeElement.value) {
        alert('Please fill in all fields: task, date, and time.');
        return;
    }

    todoList[index].name = inputNameElement.value;
    todoList[index].date = inputDateElement.value;
    todoList[index].time = inputTimeElement.value;

    localStorage.setItem('todoList', JSON.stringify(todoList));

    inputNameElement.value = '';
    inputDateElement.value = '';
    inputTimeElement.value = '';

    const addButton = document.querySelector('.js-add-button');
    addButton.innerHTML = 'Add';
    addButton.onclick = addTodo;

    updateTodoList();
}

updateTodoList();