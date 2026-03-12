# 🧠 Quiz Application

A **full-stack quiz application** built with the **MERN stack (MongoDB, Express, React, Node.js)**.
Users can attempt quizzes, view results instantly, and admins can manage questions through the backend.

# ✨ Features

✔ Attempt quiz questions
✔ Dynamic question loading from database
✔ Automatic score calculation
✔ Result summary page
✔ Admin quiz management
✔ Responsive UI

---

# 🏗️ Tech Stack

### Frontend

* React.js
* Vite
* Redux
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Tools

* Git
* GitHub
* REST API

---

# 📂 Project Structure

```
Quiz-application
│
├── client
│   ├── public
│   ├── src
│   │   ├── components
|   |   |-- helper
│   │   ├── hooks
│   │   ├── redux
│   │   ├── styles
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server
│   ├── controllers
│   ├── database
│   ├── models
│   ├── router
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```
git clone https://github.com/RanishVishwakarma/Quiz-application.git
```

Go to project directory

```
cd Quiz-application
```

---

# 📦 Install Dependencies

### Install frontend

```
cd client
npm install
```

### Install backend

```
cd ../server
npm install
```

---

# 🔑 Environment Variables

Create `.env` file inside **server** folder.

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

# ▶️ Run the Application

### Start Backend

```
cd server
npm start
```

### Start Frontend

```
cd client
npm run dev
```

Open browser:

```
http://localhost:5173
```

---

# 🧪 API Endpoints

Example endpoints:

```
GET /api/questions
POST /api/result
GET /api/result
```

---

# 🔮 Future Improvements

* JWT Authentication
* Quiz timer
* Leaderboard
* Category based quizzes
* Admin dashboard analytics

---

# 🤝 Contributing

Pull requests are welcome.

Steps:

```
Fork the repo
Create new branch
Commit your changes
Push to branch
Create Pull Request
```

---

# 👨‍💻 Author

**Ranish Kumar Vishwakarma**

GitHub
https://github.com/RanishVishwakarma

---

⭐ If you found this project useful, please **star the repository**.
