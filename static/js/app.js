document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle logic
    const themeToggle = document.getElementById('theme-toggle');
    const icon = themeToggle.querySelector('i');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.replace('ph-moon', 'ph-sun');
    }
    
    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            icon.classList.replace('ph-sun', 'ph-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('ph-moon', 'ph-sun');
        }
    });

    // Todo Logic
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const taskCounter = document.getElementById('task-counter');

    const API_URL = '/api/todos';

    // Fetch and display todos
    const fetchTodos = async () => {
        try {
            const response = await fetch(API_URL);
            const todos = await response.json();
            renderTodos(todos);
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    };

    // Render all todos
    const renderTodos = (todos) => {
        todoList.innerHTML = '';
        
        // Update counter
        const remaining = todos.filter(t => !t.completed).length;
        taskCounter.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;

        // Sort: incomplete first, then complete
        todos.sort((a, b) => a.completed - b.completed).forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.dataset.id = todo.id;
            
            const checkIcon = todo.completed ? 'ph-check-circle-fill' : 'ph-circle';
            
            li.innerHTML = `
                <div class="checkbox-wrapper" onclick="toggleTodo('${todo.id}', ${!todo.completed})">
                    <i class="ph ${checkIcon} ph-xl"></i>
                </div>
                <span class="todo-text">${escapeHtml(todo.text)}</span>
                <button class="delete-btn" onclick="deleteTodo('${todo.id}')" aria-label="Delete todo">
                    <i class="ph ph-trash"></i>
                </button>
            `;
            
            todoList.appendChild(li);
        });
    };

    // Add new todo
    todoForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (!text) return;

        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            todoInput.value = '';
            fetchTodos(); // Refresh list
        } catch (error) {
            console.error('Error adding todo:', error);
        }
    });

    // Toggle todo status (exposed to global window for onclick attr)
    window.toggleTodo = async (id, completed) => {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed })
            });
            fetchTodos();
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    };

    // Delete todo
    window.deleteTodo = async (id) => {
        const item = document.querySelector(`li[data-id="${id}"]`);
        if (item) {
            // Add exit animation class before actual deletion
            item.style.transform = 'translateY(10px)';
            item.style.opacity = '0';
        }
        
        setTimeout(async () => {
            try {
                await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                fetchTodos();
            } catch (error) {
                console.error('Error deleting todo:', error);
            }
        }, 200); // Wait for transition
    };

    // Helper to escape HTML and prevent XSS
    const escapeHtml = (unsafe) => {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };

    // Initial fetch
    fetchTodos();
});
