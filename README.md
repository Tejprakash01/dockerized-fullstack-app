🚀 Dockerized Full-Stack Application

A Dockerized full-stack application with a Node.js frontend and a Python backend, orchestrated using Docker Compose.
This project demonstrates containerization, service networking, and environment-based configuration — core DevOps concepts.

🧩 Tech Stack
Frontend

Node.js (v18)

Express.js

Native fetch API

Backend

Python 3.11

Flask

DevOps / Tools

Docker

Docker Compose

Git & GitHub

📂 Project Structure
aries/
├── backend/
│   ├── Dockerfile
│   ├── app.py
│   ├── business.py
│   └── requirements.txt
│
├── frontend/
│   ├── Dockerfile
│   ├── app.js
│   ├── package.json
│   └── package-lock.json
│
├── docker-compose.yaml
├── .dockerignore
└── README.md

⚙️ Architecture Overview

Frontend service

Runs on port 3000

Communicates with backend using Docker internal networking

Backend service

Runs on port 5000

Exposes REST APIs consumed by frontend

Docker Compose

Builds images

Creates a shared bridge network

Manages service dependencies

🐳 Docker Compose Services
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "5000:5000"

▶️ How to Run the Project
Prerequisites

Docker Desktop installed and running

Git installed

Step 1: Clone the repository
git clone <repository-url>
cd aries

Step 2: Build & run containers
docker compose up --build

Step 3: Access the application
Service	URL
Frontend	http://localhost:3000

Backend	http://localhost:5000
🛑 Stop the application
docker compose down

🔧 Environment Configuration

The frontend uses an environment variable to communicate with the backend:

BACKEND_URL=http://backend-host:5000/api


Docker Compose automatically resolves service names via its internal DNS.
