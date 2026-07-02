# Personal Task Manager

A full-stack web application for managing personal tasks with user authentication, task organization, and priority management. Built with Node.js, Express.js, MySQL, and Bootstrap.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Authentication & Security
- 🔐 User registration and login
- 🔑 JWT-based authentication
- 🔒 Password hashing with bcryptjs
- 📧 Password recovery via email (Nodemailer)
- 🔄 Password reset functionality

### Task Management
- ➕ Create, read, update, and delete tasks
- ✅ Mark tasks as complete/incomplete
- 🎯 Priority levels (Low, Medium, High)
- 📅 Due date management
- 🔍 Filter tasks by status (All, Completed, Pending)
- 📊 Sort tasks by priority, due date, or creation date
- 📈 Task statistics dashboard (Total, Completed, Pending)

### User Interface
- 🎨 Modern and responsive design with Bootstrap 5
- 📱 Mobile-friendly interface
- 🎭 Interactive modals for task creation/editing
- ⚡ Real-time task updates

## 🛠 Tech Stack

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **Sequelize** - SQL ORM for MySQL
- **MySQL2** - MySQL database driver
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcryptjs** - Password hashing
- **Nodemailer** - Email sending functionality
- **dotenv** - Environment variable management

### Frontend
- **HTML5** - Markup language
- **CSS3** - Styling
- **Bootstrap 5** - CSS framework
- **JavaScript (Vanilla)** - Client-side scripting

### Database
- **MySQL** - Relational database management system

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.11.1 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/engr-muhammad-mansoor/personal-task-manager.git
   cd personal-task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a MySQL database**
   ```sql
   CREATE DATABASE task_manager_db;
   ```

4. **Set up environment variables**
   - Copy `.env.example` to `.env`
   - Fill in your configuration (see [Configuration](#configuration) section)

5. **Start the server**
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npx nodemon server.js
   ```

6. **Access the application**
   - Open your browser and navigate to `http://localhost:5000`

## ⚙️ Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=5000

# Database Configuration
DB_NAME=task_manager_db
DB_USER=root
DB_PASS=your_mysql_password
DB_HOST=localhost
DB_DIALECT=mysql
DB_LOGGING=false
DB_TIMEZONE=+00:00

# JWT Secret Key (generate a strong random string)
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (for password recovery)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

### Generating JWT Secret

You can generate a secure JWT secret using Node.js:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Email Setup (Gmail Example)

For Gmail, you'll need to:
1. Enable 2-Step Verification
2. Generate an App Password
3. Use the App Password as `EMAIL_PASS`

## 📖 Usage

1. **Register a new account**
   - Click "Register" on the homepage
   - Fill in your username, email, and password
   - Submit the form

2. **Login**
   - Enter your email and password
   - You'll receive a JWT token for authenticated requests

3. **Manage Tasks**
   - Create new tasks with priority levels and due dates
   - Edit existing tasks
   - Mark tasks as complete
   - Filter and sort tasks
   - Delete tasks when no longer needed

4. **Password Recovery**
   - Use the "Forgot Password" feature
   - Enter your email to receive a reset link
   - Follow the instructions in the email

## 🔌 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |
| PUT | `/api/auth/reset-password` | Reset password with token | No |
| PUT | `/api/auth/forgot-password` | Request password reset email | No |
| POST | `/api/auth/change-password` | Change password (authenticated) | Yes |

### Task Routes (`/api/tasks`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tasks` | Get all tasks for logged-in user | Yes |
| POST | `/api/tasks` | Create a new task | Yes |
| PUT | `/api/tasks/:id` | Update a task | Yes |
| DELETE | `/api/tasks/:id` | Delete a task | Yes |
| PATCH | `/api/tasks/:id/complete` | Mark task as completed | Yes |

### Request/Response Examples

#### Register User
```json
POST /api/auth/register
{
  "userName": "johndoe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

#### Create Task
```json
POST /api/tasks
Headers: { "Authorization": "Bearer <token>" }
{
  "task": "Complete project documentation",
  "priority": "high",
  "due_date": "2024-12-31"
}
```

## 📁 Project Structure

```
personal-task-manager/
│
├── client/                 # Frontend files
│   ├── css/               # Bootstrap CSS files
│   ├── js/                # Bootstrap JS files
│   ├── index.html         # Homepage
│   ├── login.html         # Login page
│   ├── register.html      # Registration page
│   ├── dashboard.html     # Task dashboard
│   ├── forgot-password.html
│   ├── reset.html
│   └── script.js          # Client-side JavaScript
│
├── config/                # Configuration files
│   └── config.json        # Database config (legacy)
│
├── controllers/           # Route controllers
│   ├── authController.js  # Authentication logic
│   └── taskController.js  # Task CRUD operations
│
├── middlewares/           # Express middlewares
│   └── authMiddleware.js  # JWT verification
│
├── models/                # Sequelize models
│   ├── index.js          # Database connection
│   ├── user.js           # User model
│   └── task.js           # Task model
│
├── routes/                # API routes
│   ├── authRoutes.js     # Authentication routes
│   └── taskRoutes.js     # Task routes
│
├── server.js             # Entry point
├── package.json          # Dependencies
└── README.md            # Documentation
```

## 📸 Screenshots

_Add screenshots of your application here_

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👤 Author

**Engr. M. Mansoor**

- GitHub: [@engr-muhammad-mansoor](https://github.com/engr-muhammad-mansoor)
- LinkedIn: [engr-m-mansoor](https://www.linkedin.com/in/engr-m-mansoor)

## 🙏 Acknowledgments

- Bootstrap team for the amazing CSS framework
- Sequelize team for the powerful ORM
- All open-source contributors whose packages made this project possible

---

⭐ If you found this project helpful, please consider giving it a star!

