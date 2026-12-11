# Task Management Application

A full-stack Task Management Application built to help users organize, manage, and track their daily tasks efficiently.

## Project Overview

TaskFlow is a web-based task management system that allows users to create accounts, securely log in, and manage their personal tasks through an interactive dashboard.

## Features

- **User Authentication:** Secure registration and login using password hashing and JWT.
- **Task Management:** Create, view, update, and delete tasks.
- **Task Priority:** Categorize tasks as High, Medium, or Low.
- **Task Status:** Track Pending, In Progress, and Completed tasks.
- **Due Date Tracking:** Identify overdue, due today, and upcoming tasks.
- **Search and Filter:** Search tasks and filter them by status and priority.
- **Task Sorting:** Sort tasks by due date and priority.
- **Dashboard Analytics:** View total tasks, task status summaries, and completion percentage.
- **User Authorization:** Each user can access only their own tasks.
- **Responsive Design:** User-friendly interface across different screen sizes.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication & Security**
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
TaskManagementApp/
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Task.js
│
├── public/
│   ├── dashboard.html
│   ├── login.html
│   ├── register.html
│   ├── script.js
│   └── style.css
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/subhi-6125/TaskManagementApp.git
```

### 2. Navigate to the Project Folder

```bash
cd TaskManagementApp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
```

Replace the placeholder values with your own configuration. Never commit your `.env` file to GitHub.

### 5. Start the Application

```bash
node server.js
```

### 6. Open in Browser

```text
http://localhost:5000
```

## Author

**Subhi Meena**

GitHub: [subhi-6125](https://github.com/subhi-6125)

---

*Developed as a Full-Stack Task Management Application internship project.*
