# Todo App

A simple Full-stack Todo application with a Flask backend, SQLAlchemy (SQLite), and a Vue 3 + Vite frontend.

## How to Run

#### 1. Backend Setup (Flask)
```bash
# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the app
python app.py
```

#### 2. Frontend Setup (Vue 3 + Vite)
```bash
cd frontend

# Install dependencies
pnpm install

# Run the development server
pnpm run dev
```

---

## Features
- **SQLite Backend:** Simple, file-based database.
- **Dark Mode:** Reactive theme toggling.
- **Dockerized:** One-command setup for development.
- **Live Reload:** Code changes reflect instantly (both local and Docker).
