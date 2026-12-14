# BlogApp

MERN Blog Application (mern-pro)

A full-stack blog application built with the _MERN stack_ (MongoDB, Express.js, React.js, Node.js) featuring a modular REST API backend and a Vite + React frontend.

## Features

- _Add Blog (addBlog):_ Creates and saves new blog posts in MongoDB.
- _Show Blogs (showBlogs):_ Retrieves published blog entries from the database and renders them in the React UI.
- _Modular Backend:_ Structured into Controller, Models, and Route directories with app.js and db.js.
- _Component-Based Frontend:_ Built with React (.jsx) and Vite, organized into components and assets directories.

## Tech Stack

- _Frontend:_ React.js (JSX), Vite, JavaScript (ES6+), CSS3
- _Backend:_ Node.js, Express.js
- _Database:_ MongoDB (Mongoose)
- _Version Control:_ Git & GitHub

## Project Structure

```text
mern-pro/
├── backend/
│   ├── Controller/
│   │   └── blogController.js
│   ├── Models/
│   │   └── blogModel.js
│   ├── Route/
│   │   └── blogRoute.js
│   ├── app.js
│   ├── db.js
│   └── package.json
└── frontendd/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .gitignore
    ├── .oxlintrc.json
    ├── index.html
    ├── package.json
    ├── README.md
    └── vite.config.js
```
