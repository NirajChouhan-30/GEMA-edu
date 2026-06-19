# AI & Robotics Summer Workshop

A full-stack MERN application for an AI & Robotics Summer Workshop. The platform provides a modern landing page, workshop details, FAQs, and a registration system that stores participant information in MongoDB.

## Features

- Responsive workshop landing page
- Dedicated registration page
- React Router navigation
- Form validation using React Hook Form + Zod
- REST API built with Express.js
- MongoDB integration with Mongoose
- TypeScript on both frontend and backend
- Loading states and toast notifications
- Health check endpoint

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- React Hook Form
- Zod
- Axios
- React Hot Toast

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- Zod

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## Project Structure

```text
.
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── app.ts
│   │   └── server.ts
│   └── package.json
│
└── README.md
```

---

## API Endpoints

### Create Registration

```http
POST /api/enquiry
```

Request Body

```json
{
  "studentName": "John Doe",
  "age": 10,
  "grade": "Grade 5",
  "parentName": "Jane Doe",
  "email": "jane@example.com",
  "phone": "9876543210",
  "address": "Mumbai, Maharashtra"
}
```

Response

```json
{
  "success": true,
  "message": "Registration submitted successfully"
}
```

---

### Health Check

```http
GET /api/health
```

Response

```json
{
  "status": "ok"
}
```

---

## Environment Variables

### Frontend (`client/.env`)

```env
VITE_API_URL=http://localhost:5000
```

### Backend (`server/.env`)

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

---

## Running Locally

### Frontend

```bash
cd client

npm install

npm run dev
```

### Backend

```bash
cd server

npm install

npm run dev
```

---

## Build for Production

### Frontend

```bash
npm run build
```

### Backend

```bash
npm run build
npm start
```

---

## Live Demo

Frontend: https://gema-edu-seven.vercel.app

Backend: https://gema-edu.onrender.com

---
