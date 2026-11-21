# 🤖 AI Task Manager — MERN Stack + Gemini AI

A full-stack, production-ready AI-powered Task Manager built with the MERN stack and Google Gemini AI.

---

## ✨ Features

### Authentication
- Register / Login / Logout
- JWT authentication with 7-day expiry
- bcrypt password hashing (12 salt rounds)
- Protected routes (frontend + backend)

### Dashboard
- Welcome message with time-of-day greeting
- Stats: Total, Completed, Pending, High Priority tasks
- Visual progress bar with completion percentage
- Recent tasks list

### Task Management
- Create, Read, Update, Delete tasks
- Mark tasks complete/incomplete with one click
- Task fields: Title, Description, Status, Priority, Category, Due Date
- Overdue date highlighting
- AI-generated subtasks displayed per task

### AI Features (Powered by Google Gemini)
| Feature | What it does |
|--------|-------------|
| **AI Task Generator** | Input a project → get 6–10 structured tasks |
| **AI Task Breakdown** | Input a task → get 4–7 subtasks |
| **AI Productivity Suggestions** | Analyze your tasks → get 4 personalized tips |
| **AI Daily Planner** | Your tasks → time-blocked daily schedule |

### Search, Filter & Sort
- Live search (debounced)
- Filter by Status / Priority / Category
- Sort by Date / Due Date / Priority / Title

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| AI | Google Gemini 1.5 Flash |
| HTTP | Axios |
| State | Context API |
| Icons | Lucide React |
| Toasts | React Hot Toast |

---

## 📁 Project Structure

```
ai-task-manager/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── middleware/authMiddleware.js  # JWT verification
│   ├── models/
│   │   ├── User.js               # User schema
│   │   └── Task.js               # Task schema
│   ├── controllers/
│   │   ├── authController.js     # Register, Login, GetMe
│   │   ├── taskController.js     # CRUD + Stats
│   │   └── aiController.js       # Gemini AI endpoints
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── aiRoutes.js
│   ├── utils/gemini.js           # Gemini AI helper
│   ├── server.js                 # Express app entry
│   └── .env.example
│
└── frontend/
    └── src/
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── Tasks.jsx
        │   └── Profile.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Sidebar.jsx
        │   ├── TaskCard.jsx
        │   ├── TaskForm.jsx
        │   └── AIChat.jsx
        ├── context/AuthContext.jsx   # Global auth state
        ├── services/api.js           # Axios API config
        ├── App.jsx                   # Router setup
        └── main.jsx                  # Entry point
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+ installed
- MongoDB Atlas account (free) — [cloud.mongodb.com](https://cloud.mongodb.com)
- Google Gemini API key (free) — [aistudio.google.com](https://aistudio.google.com/app/apikey)

---

### Step 1: Clone the project

```bash
git clone https://github.com/your-username/ai-task-manager.git
cd ai-task-manager
```

---

### Step 2: Set up the Backend

```bash
cd backend
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

Edit `.env` and fill in your values:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-task-manager
JWT_SECRET=your_super_secret_jwt_key_at_least_32_chars
JWT_EXPIRE=7d
GEMINI_API_KEY=your_gemini_api_key_here
CLIENT_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster.mongodb.net
🚀 Server running on http://localhost:5000
```

---

### Step 3: Set up the Frontend

Open a new terminal:
```bash
cd frontend
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

`.env` content:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📡 API Reference

### Auth Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login user |
| GET | `/api/auth/me` | ✅ | Get current user |

### Task Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/tasks` | ✅ | Get all tasks (supports filters) |
| POST | `/api/tasks` | ✅ | Create task |
| PUT | `/api/tasks/:id` | ✅ | Update task |
| DELETE | `/api/tasks/:id` | ✅ | Delete task |
| GET | `/api/tasks/stats` | ✅ | Get task statistics |

### AI Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/ai/generate-tasks` | ✅ | Generate tasks from project description |
| POST | `/api/ai/breakdown` | ✅ | Break down a task into subtasks |
| POST | `/api/ai/suggest` | ✅ | Get productivity suggestions |
| POST | `/api/ai/daily-plan` | ✅ | Create a daily schedule |

---

## 🚢 Deployment

### Backend → Render

1. Push your project to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set:
   - **Root directory**: `backend`
   - **Build command**: `npm install`
   - **Start command**: `node server.js`
5. Add environment variables (same as your `.env` file, but set `NODE_ENV=production` and `CLIENT_URL=https://your-frontend.vercel.app`)
6. Deploy!

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Set:
   - **Root directory**: `frontend`
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
5. Deploy!

### Database → MongoDB Atlas

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster (M0)
3. Create a database user with password
4. Add `0.0.0.0/0` to IP allowlist (or your Render IP)
5. Get your connection string and use it as `MONGO_URI`

---

## 🔒 Security Features

- ✅ JWT tokens with expiry
- ✅ bcrypt password hashing (12 rounds)
- ✅ Auth middleware on all protected routes
- ✅ User data isolation (users only see their own tasks)
- ✅ Environment variables for all secrets
- ✅ CORS configured for specific origins
- ✅ MongoDB indexes for performance

---

## 🐛 Troubleshooting

**Backend won't start?**
- Check your `MONGO_URI` is correct
- Ensure MongoDB IP allowlist includes your IP (or `0.0.0.0/0`)
- Make sure `GEMINI_API_KEY` is set

**Frontend can't connect to backend?**
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Look at browser console for CORS errors

**AI features not working?**
- Verify `GEMINI_API_KEY` is valid
- Check backend console for Gemini API errors
- Make sure your Gemini API has quota available

---

## 📦 Key Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.3.2",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3",
  "@google/generative-ai": "^0.21.0",
  "cors": "^2.8.5",
  "dotenv": "^16.4.5"
}
```

### Frontend
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.22.3",
  "axios": "^1.6.8",
  "tailwindcss": "^3.4.3",
  "lucide-react": "^0.363.0",
  "react-hot-toast": "^2.4.1"
}
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/awesome-feature`)
3. Commit your changes (`git commit -m 'Add awesome feature'`)
4. Push to the branch (`git push origin feature/awesome-feature`)
5. Open a Pull Request

---

## 📄 License

MIT License — feel free to use this project for learning and production.

---

Built with ❤️ using MERN Stack + Google Gemini AI
