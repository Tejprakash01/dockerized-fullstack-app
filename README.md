🚀 Dockerized Full-Stack Application

A Dockerized full-stack application with a Node.js frontend and a Python Flask backend, orchestrated using Docker Compose.
This project demonstrates core DevOps concepts such as containerization, service networking, and environment-based configuration.

🧩 Tech Stack
Frontend

Node.js (v18)

Express.js

Native Fetch API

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
Frontend Service

Runs on port 3000

Sends HTTP requests to the backend using Docker’s internal network

Backend Service

Runs on port 5000

Exposes REST APIs consumed by the frontend

Docker Compose

Builds both images

Creates a shared bridge network

Manages service dependencies and startup order

▶️ How to Run the Project
Prerequisites

Docker Desktop installed and running

Git installed

Step 1: Clone the Repository
git clone <repository-url>
cd aries

Step 2: Build & Run Containers
docker compose up --build

Step 3: Access the Application
Service	URL
Frontend	http://localhost:3000

Backend	http://localhost:5000
🛑 Stop the Application
docker compose down

🔧 Environment Configuration

The frontend communicates with the backend using an environment variable:

BACKEND_URL=http://backend:5000/api


📌 Key DevOps Concepts Demonstrated

Multi-container application design

Docker image building

Service-to-service networking

Environment-based configuration

Orchestration using Docker Compose.
