# 🔐 Demo JWT Auth

A simple authentication system built with Node.js using **JSON Web Tokens (JWT)**.

This project demonstrates how a login system works and how protected routes can be secured using JWT authentication.

---

# 🎯 Purpose of This Project

This repository was created for practicing and learning **authentication concepts in Node.js**.

The main goals of this project are:

- Understanding **JWT authentication**
- Learning the **authentication flow**
- Practicing backend development with **Express.js**
- Implementing **protected routes**
- Using **bcrypt** to securely hash user passwords
- Validating user input such as **email format**
- Deploying a Node.js application to **Render**

This is a **learning/demo project**, not a production-ready authentication system.

---

# ✨ Features

🔑 User authentication with JWT  
🔐 Protected routes that require a valid token  
🔒 Password hashing using **bcrypt**  
✅ Email validation before authentication  
📦 Simple login authentication example  
⚡ Simple Node.js and Express setup

---

# 🔄 Authentication Flow

1. User accesses the Web App.
2. User logs in through the Auth Service.
3. Auth Service verifies credentials and generates a JWT.
4. The JWT is returned to the Web App.
5. The Web App uses the token to access protected routes and services.

---

# 👤 Demo Accounts

You can log in using one of the following demo accounts:

| Username | Password |
|--------|--------|
| admin@test.com | 123456 |
| 24522020@gm.uit.edu.vn | mypersonalemail |

Alternatively, you can create a new account to try the authentication system.

---

# 🛠 Tech Stack

- HTML/CSS
- JavaScript
- Node.js
- Express.js
- JSON Web Token (JWT)

---

# 🚀 Deployment

This project is deployed on **Render**.

>Live Demo:  
https://demo-jwt-auth.onrender.com/

---

# 📚 Possible Improvements

- Implement **refresh tokens**
- Implement **email verification and password reset**
