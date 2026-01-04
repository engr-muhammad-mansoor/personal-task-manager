require("dotenv").config();  // Load environment variables from .env
const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 5000;

// Import Sequelize instance
const { sequelize } = require("./models");

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "client")));

// Import routes
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", require("./middlewares/authMiddleware"), taskRoutes); // Apply auth middleware here

// Serve the index.html file for the root route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "client", "index.html"));
});

// Assuming you have already imported the authMiddleware
// const authenticateUser = require('./middlewares/authMiddleware');

// app.get('/dashboard', authenticateUser, (req, res) => {
//     res.setHeader('Cache-Control', 'no-store'); // Prevent caching
//     res.setHeader('Pragma', 'no-cache');        // Older HTTP/1.0 caching instructions
//     res.setHeader('Expires', '0');              // Expiration date in the past
// console.log(req);
//     res.sendFile(path.join(__dirname, 'client', 'reset.html'));
// });

// Sync Database and Start Server
sequelize.sync({ alter: true }).then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(error => console.error("Database sync failed:", error));
