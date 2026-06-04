const API_URL = "https://jsonplaceholder.typicode.com/todos";
const container = document.getElementById("todo-container");

// API থেকে ডেটা নিয়ে আসা
async function fetchTodos() {
    try {
        const response = await fetch(`${API_URL}?_limit=20`); // প্রথম ২০টি টাস্ক দেখানোর জন্য
        const todos = await response.json();
        todos.forEach(todo => renderTodoCard(todo));
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// কার্ড রেন্ডার করা
function renderTodoCard(todo) {
    const card = document.createElement("div");
    card.className = "todo-card";
    card.setAttribute("data-id", todo.id);
    card.setAttribute("data-completed", todo.completed);

    const statusText = todo.completed ? "Status: Completed" : "Status: Pending";
    const statusClass = todo.completed ? "status-completed" : "status-pending";

    card.innerHTML = `
        <div class="todo-title">${todo.title}</div>
        <div class="todo-status ${statusClass}">${statusText}</div>
        <div class="btn-container">
            <button class="toggle-btn" onclick="toggleStatus(${todo.id})">Toggle Status</button>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
        </div>
    `;
    container.appendChild(card);
}

// স্ট্যাটাস টগল (Update) করা
async function toggleStatus(id) {
    const card = document.querySelector(`[data-id="${id}"]`);
    const statusElement = card.querySelector(".todo-status");
    
    const currentStatus = card.getAttribute("data-completed") === "true";
    const newStatus = !currentStatus;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            body: JSON.stringify({ completed: newStatus }),
            headers: { 'Content-type': 'application/json; charset=UTF-8' },
        });

        if (response.ok) {
            card.setAttribute("data-completed", newStatus);
            statusElement.innerText = newStatus ? "Status: Completed" : "Status: Pending";
            statusElement.className = newStatus ? "todo-status status-completed" : "todo-status status-pending";
        } else {
            alert("Failed to update status on server.");
        }
    } catch (error) {
        console.error("Error updating status:", error);
    }
}

// কার্ড ডিলিট করা
async function deleteTodo(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        
        if (response.ok) {
            const cardToRemove = document.querySelector(`[data-id="${id}"]`);
            if (cardToRemove) cardToRemove.remove(); // রিলোড ছাড়াই স্ক্রিন থেকে মুছে যাবে
        } else {
            alert("Failed to delete from server.");
        }
    } catch (error) {
        console.error("Error deleting todo:", error);
    }
}

// লোড হওয়ার সাথে সাথে চালু হবে
document.addEventListener("DOMContentLoaded", fetchTodos);