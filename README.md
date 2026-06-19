📋 Task Manager

A simple and responsive Task Manager web application built using React.js, Node.js, and Express.js. This application allows users to add and manage daily tasks through an interactive user interface and a RESTful backend API.

🚀 Features
Add new tasks
View task list
Responsive user interface
REST API integration
Frontend and Backend separation
Real-time task updates

🛠️ Technologies Used
Frontend
React.js
Vite
JavaScript
CSS
Backend
Node.js
Express.js
CORS

📂 Project Structure
Task-Manager
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── server.js
│   └── package.json
│
└── README.md
⚙️ Installation
Clone Repository
git clone https://github.com/dakshinbanu/Task--Manager.git
Backend Setup
cd backend
npm install
node server.js

Frontend Setup
cd frontend
npm install
npm run dev

Open Browser
http://localhost:5173
🔗 API Endpoints
Get All Tasks
GET /tasks
Add New Task
POST /tasks

Request Body:

{
  "title": "Complete Project"
}

Response:

{
  "message": "Task Added",
  "task": {
    "title": "Complete Project"
  }
}
