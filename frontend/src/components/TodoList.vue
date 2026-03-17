<script setup>
import { ref, onMounted, computed } from 'vue'

const todos = ref([])
const newTaskText = ref('')

const API_URL = '/api/todos'

// Fetch todos from the backend
const fetchTodos = async () => {
  try {
    const response = await fetch(API_URL)
    todos.value = await response.json()
  } catch (error) {
    console.error('Error fetching todos:', error)
  }
}

// Add a new todo
const addTodo = async () => {
  const text = newTaskText.value.trim()
  if (!text) return

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    })
    newTaskText.value = ''
    await fetchTodos()
  } catch (error) {
    console.error('Error adding todo:', error)
  }
}

// Toggle todo completion status
const toggleTodo = async (todo) => {
  try {
    await fetch(`${API_URL}/${todo.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed })
    })
    await fetchTodos()
  } catch (error) {
    console.error('Error updating todo:', error)
  }
}

// Delete a todo
const deleteTodo = async (id) => {
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    await fetchTodos()
  } catch (error) {
    console.error('Error deleting todo:', error)
  }
}

const remainingTasks = computed(() => {
  return todos.value.filter(t => !t.completed).length
})

const sortedTodos = computed(() => {
  return [...todos.value].sort((a, b) => a.completed - b.completed)
})

const isDarkTheme = ref(false)

const toggleTheme = () => {
  isDarkTheme.value = !isDarkTheme.value
  if (isDarkTheme.value) {
    document.documentElement.setAttribute('data-theme', 'dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
    localStorage.setItem('theme', 'light')
  }
}

onMounted(() => {
  // Check initial theme
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    isDarkTheme.value = true
    document.documentElement.setAttribute('data-theme', 'dark')
  }
  
  // Load phosphor-icons if not already present
  if (!document.querySelector('script[src="https://unpkg.com/@phosphor-icons/web"]')) {
      const script = document.createElement('script')
      script.src = 'https://unpkg.com/@phosphor-icons/web'
      document.head.appendChild(script)
  }

  fetchTodos()
})
</script>

<template>
  <div class="app-container">
    <header>
      <div class="header-content">
        <h1>Tasks</h1>
        <p class="subtitle" id="task-counter">{{ remainingTasks }} task{{ remainingTasks !== 1 ? 's' : '' }} remaining</p>
      </div>
      <div class="theme-toggle" id="theme-toggle" @click="toggleTheme">
        <i v-if="isDarkTheme" class="ph ph-sun"></i>
        <i v-else class="ph ph-moon"></i>
      </div>
    </header>

    <main>
      <form id="todo-form" class="todo-form" @submit.prevent="addTodo">
        <div class="input-group">
          <i class="ph ph-plus"></i>
          <input 
            type="text" 
            id="todo-input" 
            v-model="newTaskText" 
            placeholder="Add a new task..." 
            autocomplete="off" 
            required
          >
        </div>
      </form>

      <ul id="todo-list" class="todo-list">
        <li 
          v-for="todo in sortedTodos" 
          :key="todo.id" 
          :class="['todo-item', { completed: todo.completed }]"
        >
          <div class="checkbox-wrapper" @click="toggleTodo(todo)">
            <i :class="['ph', 'ph-xl', todo.completed ? 'ph-check-circle-fill' : 'ph-circle']"></i>
          </div>
          <span class="todo-text">{{ todo.text }}</span>
          <button class="delete-btn" @click="deleteTodo(todo.id)" aria-label="Delete todo">
            <i class="ph ph-trash"></i>
          </button>
        </li>
      </ul>
    </main>
  </div>
</template>

<style scoped>
/* Scoped styles can go here if needed, but we rely mostly on the global style.css */
</style>
