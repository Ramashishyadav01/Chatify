<div align="center">

# 💬 ChatApp

### Real-Time Chat Application

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

**A modern, real-time chat application with instant messaging, live online status, typing indicators, and image sharing.**

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🏗️ Tech Stack](#️-tech-stack)
- [📁 Folder Structure](#-folder-structure)
- [⚙️ Environment Variables](#️-environment-variables)
- [🚀 Getting Started](#-getting-started)
- [📡 API Reference](#-api-reference)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

- 🔐 **Secure Authentication** — JWT-based login and signup with HTTP-only cookies
- 👥 **Contacts & Chats** — Switch between your contact list and active conversations
- ⚡ **Real-Time Messaging** — Instant message delivery powered by Socket.io
- 🟢 **Online Status** — See who's online in real time
- ✍️ **Typing Indicators** — Know when someone is typing a reply
- 🖼️ **Image Sharing** — Send images directly in the chat
- 🗑️ **Delete Messages** — Remove your own messages from a conversation
- 🔊 **Sound Effects** — Keyboard typing sounds and click sounds for a satisfying UX
- 🖼️ **Profile Pictures** — Upload and update your avatar anytime
- 📱 **Responsive Design** — Works smoothly on mobile and desktop

---

## 🏗️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React.js** | UI component library |
| **Zustand** | Lightweight global state management |
| **React Router** | Client-side page routing |
| **Axios** | HTTP requests to the backend API |
| **Socket.io Client** | Real-time WebSocket communication |
| **Tailwind CSS + DaisyUI** | Styling and UI components |
| **Lucide React** | Clean, consistent icons |
| **React Hot Toast** | Toast notifications |

### Backend
| Technology | Purpose |
|---|---|
| **Node.js + Express** | REST API server |
| **Socket.io** | Real-time bidirectional event handling |
| **MongoDB + Mongoose** | Database and schema modeling |
| **JWT** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Cloudinary** *(optional)* | Profile image storage |

---

## 📁 Folder Structure

```
chatapp/
│
├── backend/                  # Node.js + Express + Socket.io server
│   ├── controllers/          # Route logic (auth, messages)
│   ├── middleware/           # JWT auth guard
│   ├── models/               # Mongoose schemas (User, Message)
│   ├── routes/               # API route definitions
│   ├── lib/                  # Socket.io setup, DB connection, Cloudinary
│   ├── .env                  # ⚠️ Environment variables (never commit!)
│   └── server.js             # Entry point
│
├── frontend/                 # React application
│   ├── public/
│   │   └── sounds/           # Keystroke & click audio files
│   └── src/
│       ├── components/       # Reusable UI components
│       ├── pages/            # ChatPage, LoginPage, SignUpPage
│       ├── store/            # Zustand stores (auth, chat)
│       ├── hooks/            # Custom hooks (e.g. useKeyboardSound)
│       ├── lib/              # Axios instance, utility functions
│       └── App.jsx           # Root component with routes
│
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the `backend/` folder with the following variables:

```env
PORT=3000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/chatapp

JWT_SECRET=your_jwt_secret_key
NODE_ENV=development

# Cloudinary (for profile picture uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

| Variable | Description |
|---|---|
| `PORT` | Port the backend server runs on |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `NODE_ENV` | `development` or `production` |
| `CLOUDINARY_*` | Required only if using Cloudinary for image uploads |

> ⚠️ Never commit your `.env` file. Make sure it's listed in `.gitignore`.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/) v9+
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster or local MongoDB instance

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/chatapp.git
cd chatapp
```

### 2. Set Up the Backend

```bash
cd backend
npm install
cp .env.example .env   # Fill in your values
npm run dev
# Server running at → http://localhost:3000
```

### 3. Set Up the Frontend

```bash
# Open a new terminal
cd frontend
npm install
npm run dev
# App running at → http://localhost:5173
```

---

## 📡 API Reference

All endpoints are prefixed with `/api`.

### 🔐 Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | ❌ | Register a new user |
| `POST` | `/api/auth/login` | ❌ | Log in and receive a JWT cookie |
| `POST` | `/api/auth/logout` | ✅ | Log out and clear the session |
| `GET` | `/api/auth/check` | ✅ | Check if the user is authenticated |
| `PUT` | `/api/auth/update-profile` | ✅ | Update profile picture |

### 💬 Messages

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/messages/users` | ✅ | Get all users (contact list) |
| `GET` | `/api/messages/:userId` | ✅ | Get conversation with a user |
| `POST` | `/api/messages/send/:userId` | ✅ | Send a message to a user |
| `DELETE` | `/api/messages/:messageId` | ✅ | Delete your own message |

### 🔌 Socket Events

| Event | Direction | Description |
|---|---|---|
| `getOnlineUsers` | Server → Client | Sends list of online user IDs |
| `typing` | Client → Server | Notifies that the user is typing |
| `stopTyping` | Client → Server | Notifies that the user stopped typing |
| `newMessage` | Client → Server | Emits a newly sent message |
| `messageReceived` | Server → Client | Delivers a new message to the recipient |

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork this repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please keep your code clean, well-commented, and consistent with the existing style.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ and Socket.io

If you found this useful, drop a ⭐ on GitHub!

</div>
