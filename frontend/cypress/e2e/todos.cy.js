describe('Todo App E2E Tests', () => {
  beforeEach(() => {
    // Clear todos before each test by interacting with the UI or API
    // Since we don't have a dedicated clear API, we'll just intercept the GET request
    // and provide an empty array to start fresh.
    cy.intercept('GET', '/api/todos', []).as('getTodos')
    cy.visit('/')
    cy.wait('@getTodos')
  })

  it('loads the app and shows 0 tasks', () => {
    cy.contains('h1', 'Tasks')
    cy.get('#task-counter').should('contain', '0 tasks remaining')
    cy.get('.todo-item').should('have.length', 0)
  })

  it('allows adding a new task', () => {
    // Intercept POST request to mock the backend response
    cy.intercept('POST', '/api/todos', {
      statusCode: 201,
      body: {
        id: '1',
        text: 'Buy milk',
        completed: false
      }
    }).as('addTodo')

    // Intercept subsequent GET request
    cy.intercept('GET', '/api/todos', [
      { id: '1', text: 'Buy milk', completed: false }
    ]).as('getTodosAfterAdd')

    cy.get('#todo-input').type('Buy milk{enter}')
    
    cy.wait('@addTodo')
    cy.wait('@getTodosAfterAdd')

    cy.get('.todo-item').should('have.length', 1)
    cy.get('.todo-item').first().should('contain', 'Buy milk')
    cy.get('#task-counter').should('contain', '1 task remaining')
  })

  it('allows completing a task', () => {
    // Initialize with one task
    cy.intercept('GET', '/api/todos', [
      { id: '1', text: 'Buy milk', completed: false }
    ]).as('getTodosSingle')
    
    cy.visit('/')
    cy.wait('@getTodosSingle')

    // Mock the PUT request
    cy.intercept('PUT', '/api/todos/1', {
      statusCode: 200,
      body: { id: '1', text: 'Buy milk', completed: true }
    }).as('completeTodo')

    // Mock GET request after complete
    cy.intercept('GET', '/api/todos', [
      { id: '1', text: 'Buy milk', completed: true }
    ]).as('getTodosAfterComplete')

    cy.get('.todo-item').first().find('.checkbox-wrapper').click()

    cy.wait('@completeTodo')
    cy.wait('@getTodosAfterComplete')

    cy.get('.todo-item').first().should('have.class', 'completed')
    cy.get('#task-counter').should('contain', '0 tasks remaining') // completed tasks don't count towards remaining
  })

  it('allows deleting a task', () => {
    // Initialize with one task
    cy.intercept('GET', '/api/todos', [
      { id: '1', text: 'Buy milk', completed: false }
    ]).as('getTodosSingle')
    
    cy.visit('/')
    cy.wait('@getTodosSingle')

    // Mock DELETE
    cy.intercept('DELETE', '/api/todos/1', {
      statusCode: 200,
      body: { message: 'Todo deleted' }
    }).as('deleteTodo')

    // Mock GET after delete
    cy.intercept('GET', '/api/todos', []).as('getTodosAfterDelete')

    // Click hidden delete button (force true)
    cy.get('.todo-item').first().find('.delete-btn').click({ force: true })

    cy.wait('@deleteTodo')
    cy.wait('@getTodosAfterDelete')

    cy.get('.todo-item').should('have.length', 0)
    cy.get('#task-counter').should('contain', '0 tasks remaining')
  })
})
