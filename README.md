# 🌐 ConnectHub – Mini Social Media Application

A full-stack social media application where users can create accounts, share posts, explore a public feed, like posts, and interact through comments.

## 📌 Project Overview

ConnectHub is a mini social networking platform developed as part of the 3W Full Stack Internship Assignment.

The application provides a simple and interactive platform where users can connect and share content through text and images.

## ✨ Features

- 🔐 User Registration and Login
- 📝 Create text-based posts
- 🖼️ Share image posts using image URLs
- 🌍 Public social feed
- ❤️ Like and Unlike posts
- 💬 Comment on posts
- 👤 Display usernames
- 🔄 Persistent data storage using MongoDB

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

## 📂 Project Structure

```text
ConnectHub/
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── posts.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Bushra-Khalid28/ConnectHub.git
cd ConnectHub
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/posts` | Get all posts |
| POST | `/api/posts` | Create a post |
| PUT | `/api/posts/:id/like` | Like or unlike a post |
| POST | `/api/posts/:id/comment` | Add a comment |

## 🗄️ Database Collections

ConnectHub uses two MongoDB collections:

- **Users:** Stores user registration and authentication details.
- **Posts:** Stores post content, image URLs, likes, and comments.

## 🎯 Learning Outcomes

- Understanding full-stack application development.
- Connecting React frontend with Node.js backend.
- Building REST APIs using Express.js.
- Working with MongoDB and Mongoose.
- Implementing user authentication.
- Managing posts, likes, and comments.

## 👩‍💻 Developer

**Bushra Khalid**

B.Tech Computer Science Student

[GitHub Profile](https://github.com/Bushra-Khalid28)

---

⭐ If you find this project interesting, feel free to explore the repository!
