# 💬 ChatSphere - Real-Time MERN Chat Application

A modern, full-stack real-time chat application built with the **MERN Stack** and **Socket.IO**. ChatSphere enables users to communicate instantly through a secure and responsive messaging platform featuring JWT authentication, real-time messaging, user profiles, and a clean modern interface.

---

## 🚀 Features

### 👤 User Authentication
- Secure User Registration
- User Login & Logout
- JWT-based Authentication
- Password Encryption using bcrypt
- Protected Routes
- Persistent User Sessions

### 💬 Real-Time Messaging
- One-to-One Instant Messaging
- Real-Time Message Delivery using Socket.IO
- Online User Detection
- Automatic Message Updates
- Conversation History
- Auto Scroll to Latest Messages

### 👥 User Management
- View All Registered Users
- Search Users
- User Profile Information
- Online & Offline Status
- User Avatar Support

### 🎨 User Interface
- Responsive Modern UI
- Three-Panel Chat Layout
- Mobile Responsive Design
- Clean User Experience
- Fast Navigation

### 🔒 Security
- JWT Authentication
- Password Hashing using bcrypt
- Protected Backend APIs
- Secure Route Middleware
- Environment Variable Configuration

---

## 🛠️ Technologies Used

### Frontend
- React.js
- React Router DOM
- Axios
- Context API
- Tailwind CSS
- Socket.IO Client
- React Icons
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT (JSON Web Token)
- bcrypt
- dotenv
- CORS

### Database
- MongoDB Atlas

### Deployment
- Render (Frontend)
- Render (Backend)
- MongoDB Atlas

---

## 📂 Project Structure

```
chat-app/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/chat-app.git
cd chat-app
```

---

### 2️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

---

### 3️⃣ Configure Backend Environment Variables

Create a `.env` file inside the **backend** folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173

NODE_ENV=development
```

---

### 4️⃣ Start Backend

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

### 5️⃣ Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

### 6️⃣ Configure Frontend Environment Variables

Create a `.env` file inside the **frontend** folder.

```env
VITE_API_URL=http://localhost:5000/api

VITE_SOCKET_URL=http://localhost:5000
```

---

### 7️⃣ Start Frontend

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🌐 Deployment

### Backend

Deploy Backend on **Render**

Environment Variables

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=https://your-frontend.onrender.com

NODE_ENV=production
```

---

### Frontend

Deploy Frontend on **Render**

Environment Variables

```env
VITE_API_URL=https://your-backend.onrender.com/api

VITE_SOCKET_URL=https://your-backend.onrender.com
```

---

## 📸 Screenshots

> Add project screenshots here.

### Login Page

```
images/login.png
```

### Register Page

```
images/register.png
```

### Chat Dashboard

```
images/chat-dashboard.png
```

### User Profile

```
images/profile.png
```

---

## 🔄 Application Workflow

```
User Registration
        │
        ▼
JWT Authentication
        │
        ▼
User Login
        │
        ▼
Load User Data
        │
        ▼
Socket.IO Connection
        │
        ▼
View Online Users
        │
        ▼
Open Conversation
        │
        ▼
Send / Receive Messages
        │
        ▼
Real-Time Chat Updates
```

---

## 🔐 Authentication Flow

```
Register/Login
      │
      ▼
Generate JWT
      │
      ▼
Store Token
      │
      ▼
Axios Interceptor
      │
      ▼
Protected API Requests
      │
      ▼
Authorized User Access
```

---

## 📡 Socket.IO Flow

```
Frontend Connects
        │
        ▼
Socket.IO Server
        │
        ▼
User Connected
        │
        ▼
Track Online Users
        │
        ▼
Send Message
        │
        ▼
Emit Event
        │
        ▼
Receive Message Instantly
```

---

## 📚 Key Learning Outcomes

- Full Stack MERN Development
- REST API Development
- JWT Authentication
- Password Hashing
- MongoDB & Mongoose
- Socket.IO Integration
- Real-Time Communication
- Context API
- Axios API Handling
- Protected Routes
- Deployment using Render
- MongoDB Atlas Integration
- Environment Variable Management
- CORS Configuration
- Production Debugging

---

## 🚧 Future Enhancements

- Group Chats
- Typing Indicators
- Read Receipts
- Emoji Picker
- Image Sharing
- Voice Messages
- Video Calling
- Notifications
- Theme Customization
- Message Reactions
- File Sharing
- User Blocking
- Friend Requests

---

## 👨‍💻 Author

**Kamalesh S**

📧 Email: skamalesh0204@outlook.com

🔗 LinkedIn: https://www.linkedin.com/in/kamalesh-s2004

💻 GitHub: https://github.com/kamaleshs-codes

🌐 Portfolio: https://kamaleshs-codes.github.io/Portfolio/

---

## ⭐ Support

If you found this project helpful, consider giving it a **⭐ Star** on GitHub.

It helps others discover the project and motivates further improvements.