const API_URL = "https://jsonplaceholder.typicode.com/todos";
const container = document.getElementById("todo-container");

// Fetch and display todos
async function fetchTodos() {
    try {
        const response = await fetch(`${API_URL}?_limit=20`); // Limiting to 20 items for ideal rendering UX
        const todos = await response.json();
        todos.forEach(todo => renderTodoCard(todo));
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// Render individual cards
function renderTodoCard(todo) {
    const card = document.createElement("div");
    card.className = "todo-card";
    card.setAttribute("data-id", todo.id);

    const statusText = todo.completed ? "Status: Completed" : "Status: Pending";
    const statusClass = todo.completed ? "status-completed" : "status-pending";

    card.innerHTML = `
        <div class="todo-title">${todo.title}</div>
        <div class="todo-status ${statusClass}">${statusText}</div>
        <div class="btn-container">
            <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
        </div>
    `;
    container.appendChild(card);
}

// Delete functionality
async function deleteTodo(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            // Instantly remove card layout from screen without reloading page
            const cardToRemove = document.querySelector(`[data-id="${id}"]`);
            if (cardToRemove) cardToRemove.remove();
        } else {
            alert("Failed to delete the resource from the server.");
        }
    } catch (error) {
        console.error("Error deleting todo:", error);
    }
}

// Initialize Application
document.addEventListener("DOMContentLoaded", fetchTodos);