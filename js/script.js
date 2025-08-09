///Array to store todo Items
let todoList = [];

function validateForm() {
    const todoInput= document.getElementById('todo-input').value.trim();
    const dateInput= document.getElementById('date-input').value
    
    //Check if inputs are empty
    if(todoInput===''|| dateInput ==='') {
        alert('Please enter a todo and a due date.');
    } else{
        //add the todo
        addTodo(todoInput,dateInput);
        //Clear the input fields
        document.getElementById('todo-input').value='';
        document.getElementById('date-input').value='';
    }
}

// Add new todo to array
function addTodo(todo, date) {
    const todoItem = {
        task: todo,
        date: date,
        status: 'Pending'
    };
    todoList.push(todoItem);
    displayTodos();
}

// Display todo list
function displayTodos() {
    const todoListElement = document.getElementById('todo-items');
    todoListElement.innerHTML = ''; // Clear list

    if (todoList.length === 0) {
        todoListElement.innerHTML = '<p class="text-blue-200 text-center">No task found</p>';
        return;
    }

    todoList.forEach((item, index) => {
        todoListElement.innerHTML += `
            <div class="flex justify-between text-blue-200 border-b border-slate-700 py-2">
                <span class="w-1/4">${item.task}</span>
                <span class="w-1/4">${item.date}</span>
                <span class="w-1/4">${item.status}</span>
                <button class="w-1/4 text-red-400 hover:text-red-600" onclick="deleteTodo(${index})">Delete</button>
            </div>
        `;
    });
}

// Delete all todos
function deleteAllTodos() {
    if (todoList.length === 0) return;
    if (confirm('Are you sure you want to delete all tasks?')) {
        todoList = [];
        displayTodos();
    }
}

// Remove a specific todo
function deleteTodo(index) {
    todoList.splice(index, 1);
    displayTodos();
}

// Sort by Task
function sortByTask() {
    todoList.sort((a, b) => a.task.localeCompare(b.task));
    displayTodos();
}

// Sort by Date
function sortByDate() {
    todoList.sort((a, b) => new Date(a.date) - new Date(b.date));
    displayTodos();
}
document.getElementById('delete-all-button').addEventListener('click', deleteAllTodos);
document.getElementById('sort-task-button').addEventListener('click', sortByTask);
document.getElementById('sort-date-button').addEventListener('click', sortByDate);