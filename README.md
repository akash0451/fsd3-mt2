# Campus Facility Complaint Management System

A full-stack web application built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** for submitting, tracking, and managing campus facility complaints.

**Student Name:** Akash Gupta  
**Roll Number:** 2500320100122  

### Live Deployment (Render)

- **Frontend App:** https://fsd3-mt2-frontend-scxk.onrender.com
- **Backend API:** https://fsd3-mt2-backend-h94a.onrender.com
- **Health Check:** https://fsd3-mt2-backend-h94a.onrender.com/api/health

---

## Project Folder Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── ComplaintDetails.jsx
│   │   │   ├── Complaints.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── SubmitComplaint.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── models/
│   │   └── Complaint.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

---

## Features

- **Dashboard:** Displays total, pending, in-progress, and resolved complaint counts along with a resolution progress indicator and recent complaints.
- **Submit Complaint:** Validated form supporting `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, and `Other` categories. Every new complaint starts with status `Pending`.
- **All Complaints:** View all complaints, search by roll number, filter by category and status, update status to `In Progress` or `Resolved`, and delete complaints.
- **Complaint Details:** View full complaint information, edit details, update status (`Pending`, `In Progress`, `Resolved`), or delete the complaint.
- **Persistent Footer:** Displays student name (`Akash Gupta`) and roll number (`2500320100122`) across all pages.

---

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/complaints` | Submit a new complaint |
| `GET` | `/api/complaints` | Get all complaints (supports `rollNumber`, `category`, `status` query params) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details/status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |
| `GET` | `/api/dashboard` | Get complaint statistics (`totalComplaints`, `pendingComplaints`, `inProgressComplaints`, `resolvedComplaints`) |

---

## Local Setup & Execution Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local MongoDB instance or MongoDB Atlas cluster)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update MONGODB_URI in .env if using MongoDB Atlas
npm run dev
```
The backend connects to database `CampusComplaintDB` (collection `complaints`) and runs on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
The frontend runs on `http://localhost:5173` and communicates with the backend via the Fetch API (`VITE_API_URL=http://localhost:5000`).

---

## Deployment on Render

This repository includes a [`render.yaml`](render.yaml) Blueprint and [`frontend/public/_redirects`](frontend/public/_redirects) for React Router SPA routing.

- **Backend Web Service:** Root directory `backend`, build command `npm install`, start command `npm start`, health check `/api/health`. Set environment variables `MONGODB_URI`, `CORS_ORIGIN`, and `PORT`.
- **Frontend Static Site:** Root directory `frontend`, build command `npm install && npm run build`, publish directory `dist`. Set environment variable `VITE_API_URL` to your deployed backend Render URL and configure SPA rewrite `/*` → `/index.html`.

### Sample API Usage

```bash
# Submit a complaint
curl -X POST https://fsd3-mt2-backend-h94a.onrender.com/api/complaints \
  -H "Content-Type: application/json" \
  -d '{
    "studentName": "Akash Gupta",
    "rollNumber": "2500320100122",
    "email": "akash@campus.edu",
    "category": "Internet",
    "location": "Hostel Block A, Floor 2",
    "description": "Wi-Fi router disconnects frequently."
  }'

# Get dashboard counts
curl https://fsd3-mt2-backend-h94a.onrender.com/api/dashboard
```
