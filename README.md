# E-Commerce App: React + Flask + MongoDB

The starting point of an **e-commerce web application** with a **React** frontend and a **Flask** REST API backed by **MongoDB**. It currently covers the foundation: user registration and login screens on the frontend, and a Flask API for creating and fetching users with role support planned.

> 🚧 **Status: work in progress.** The authentication flow and user management are being built. Product, cart and order features are planned.

## Features (current)

**Frontend**
- Register page (company name, email, phone, password, confirm password)
- Login page
- Navbar and a protected Home page that redirects to Login when you're not signed in
- JWT stored in `localStorage` to track the logged-in state
- Styled with Tailwind CSS

**Backend**
- Flask REST API with CORS enabled
- MongoDB connection with PyMongo (`ecom` database)
- `POST /create_user`: create a user
- `GET /user/<user_id>`: fetch a user by ID
- Flask-JWT-Extended set up for token-based auth
- Role model (`roles` collection) for role-based access

## Tech Stack

| Part | Technology |
|------|------------|
| Frontend | React 19, Vite, React Router 7, Tailwind CSS 4 |
| Backend | Python, Flask, Flask-CORS, Flask-JWT-Extended, bcrypt |
| Database | MongoDB (PyMongo) |

## Project Structure

```
├── flaskapp/
│   ├── app.py               # Flask app, MongoDB and JWT setup
│   ├── models/
│   │   ├── user.py          # User helpers (create, get with role)
│   │   └── roles.py         # Role helper
│   └── routes/
│       └── user_routes.py   # User API routes (Blueprint)
└── frontend/
    └── src/
        ├── context/         # App context
        ├── pages/           # home, login, register, navbar
        ├── App.jsx          # Routes
        └── main.jsx
```

> The `flaskapp/` folder also contains a Windows virtual environment (`Lib/`, `Scripts/`, `pyvenv.cfg`). Create your own virtual environment instead of using it.

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+
- MongoDB running locally on `mongodb://localhost:27017`

### 1. Clone

```bash
git clone https://github.com/Al-Amin14/Ecom_react_flask_mongo.git
cd Ecom_react_flask_mongo
```

### 2. Backend

```bash
cd flaskapp
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install flask flask-cors flask-jwt-extended pymongo bcrypt
python app.py
```

The API runs at `http://127.0.0.1:5000`.

> Before deploying, change the `JWT_SECRET_KEY` and `secret_key` values in `app.py`, preferably by loading them from environment variables.

### 3. Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Body / Params | Description |
|--------|----------|---------------|-------------|
| POST | `/create_user` | `{ "username", "email", "password" }` | Create a new user |
| GET | `/user/<user_id>` | MongoDB ObjectId | Get a user by ID |

## Roadmap

- [ ] Connect the Register/Login forms to the API
- [ ] Hash passwords with bcrypt and return a JWT on login
- [ ] Product catalog
- [ ] Shopping cart and checkout
- [ ] Admin and seller roles
