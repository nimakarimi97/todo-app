import pytest
import sys
import os

# Add parent directory to sys.path to import app
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from app import app, db, Todo

@pytest.fixture
def client():
    app.config['TESTING'] = True
    # Use SQLite memory DB for faster testing instead of Postgres
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
    
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            yield client
            db.session.remove()
            db.drop_all()

def test_get_todos_empty(client):
    response = client.get('/api/todos')
    assert response.status_code == 200
    assert response.json == []

def test_add_todo(client):
    response = client.post('/api/todos', json={'text': 'Test todo'})
    assert response.status_code == 201
    assert 'id' in response.json
    assert response.json['text'] == 'Test todo'
    assert response.json['completed'] is False
    
    with app.app_context():
        assert Todo.query.count() == 1

def test_add_todo_invalid(client):
    response = client.post('/api/todos', json={})
    assert response.status_code == 400
    assert 'error' in response.json

def test_update_todo(client):
    # First, add a todo
    response = client.post('/api/todos', json={'text': 'Test todo'})
    todo_id = response.json['id']

    # Now, update it
    update_response = client.put(f'/api/todos/{todo_id}', json={'completed': True, 'text': 'Updated text'})
    assert update_response.status_code == 200
    assert update_response.json['completed'] is True
    assert update_response.json['text'] == 'Updated text'

def test_delete_todo(client):
    # First, add a todo
    response = client.post('/api/todos', json={'text': 'Test todo'})
    todo_id = response.json['id']

    # Now, delete it
    delete_response = client.delete(f'/api/todos/{todo_id}')
    assert delete_response.status_code == 200

    # Verify it's gone
    get_response = client.get('/api/todos')
    assert len(get_response.json) == 0

def test_delete_todo_not_found(client):
    delete_response = client.delete('/api/todos/nonexistent-id')
    assert delete_response.status_code == 404
