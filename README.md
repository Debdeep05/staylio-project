# Staylio 🏠  
*A Full-Stack Web Application*

Staylio is a full-stack web application built using **Node.js**, **Express.js**, **EJS**, and **MongoDB**, following the **MVC (Model–View–Controller)** architecture.  
The project is inspired by real-world accommodation or listing platforms and focuses on clean backend design, server-side rendering, and scalable code structure.

This project was developed as a **learning-focused yet production-ready application**, demonstrating backend development skills, routing, database modeling, middleware usage, and deployment-ready configuration.

---

## 🎯 Purpose of the Project

The main goal of this project is to:

- Understand how **real-world web applications are structured**
- Practice **backend development with Node.js & Express**
- Learn **server-side rendering using EJS**
- Implement **clean MVC architecture**
- Handle middleware, routes, controllers, and utilities efficiently.


## 🧠 Tech Stack

### Backend
- **Node.js** – JavaScript runtime
- **Express.js** – Web framework
- **MongoDB** – Database (via schema definitions)
- **Mongoose** – ODM (if used internally)

### Frontend
- **EJS (Embedded JavaScript Templates)** – Server-side rendering
- **HTML, CSS, JavaScript** – UI and interactions
- **Bootstrap / Custom CSS** – Styling (if applied)

### Other Tools & Concepts
- MVC Architecture
- Middleware handling
- Environment configuration
- Cloud configuration support
- RESTful routing principles


This structure shows you understand **separation of concerns**, scalability, and real-world backend design.


## 🔄 Application Flow (How Everything Works)

1. **Client sends a request** (e.g., view listings)
2. **Route** receives the request
3. **Controller** processes logic
4. **Model** interacts with database
5. **Controller sends data** to the view
6. **EJS renders HTML** and sends response to the browser



## 🚀 Features (Current & Core)

- Server-side rendered pages using **EJS**
- Structured routing using **Express Router**
- Database schema and validations
- Reusable middleware
- Modular controller logic
- Static asset handling
- Ready for cloud deployment
- Clean error handling structure

> Features like authentication, image upload, payments, or maps can be easily added due to the modular structure.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Debdeep05/staylio-project.git
cd staylio-project

npm install

Create a .env file in the root directory:

PORT=3000
DATABASE_URL=your_database_url
SESSION_SECRET=your_secret_key

Run the Application

npm start
or for development:
nodemon app.js
```
------------------------------------------------
🤝 Contributing
Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Open a Pull Request.


## THANKYOU
Created by - Debdeep Sarkar.
Live Demo - https://staylio-project.onrender.com/listings