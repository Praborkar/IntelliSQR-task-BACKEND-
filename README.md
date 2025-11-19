# IntelliSQR Todo Manager – Backend

A fully typed Node.js + TypeScript backend that provides authentication, todo management APIs, and centralized error logging using MongoDB.

## 🌍 Live API
**Backend URL:** https://intellisqr-task-backend.onrender.com  
(Example route: `/api/auth/login`)

## 🚀 Tech Stack
- Node.js + TypeScript  
- Express.js  
- MongoDB Atlas  
- Mongoose  
- JWT Authentication  
- Bcrypt  
- Centralized Error Handling  
- Logger collection for backend errors  

## 🔐 Auth Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Login + token |
| POST | `/api/auth/forgot-password` | Request reset |
| POST | `/api/auth/reset-password` | Reset with token |

## 📝 Todo Routes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/todos` | Create todo |
| GET | `/api/todos` | List todos |
| PUT | `/api/todos/:id` | Update todo |
| PATCH | `/api/todos/:id/toggle` | Mark completed/undo |
| DELETE | `/api/todos/:id` | Delete todo |

## 📂 Folder Structure
```
src/
  controllers/
  middlewares/
  models/
  routes/
  utils/
  index.ts
```

## ⚙️ Getting Started
```
git clone <your-backend-repo>
cd backend
npm install
npm run dev
```

### Create `.env`
```
MONGO_URL=<your-atlas-url>
JWT_SECRET=<your-secret>
CLIENT_URL=https://intellisqr.netlify.app
PORT=5000
```

## 📌 Assumptions
- Every todo belongs to a user.  
- All protected routes require a valid JWT.  
- All backend errors are logged in a separate MongoDB collection.  

## 📸 Demo Video
https://drive.google.com/file/d/1iNjJmO8ACJ7nBp-672y2bVnB9ps7gXjX/view?usp=drive_link
