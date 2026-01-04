const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {User} = require("../models");
const nodemailer = require("nodemailer");

// Register a new user
exports.register = async (req, res) => {
    const {userName, email, password} = req.body;

    try {
        // Check if the user already exists
        const existingUser = await User.findOne({where: {email}});
        if (existingUser) return res.status(400).json({error: "User already exists with the provided email."});
        const existingUserName = await User.findOne({where: {userName}});
        if (existingUserName) return res.status(400).json({error: "User already exists with the provided user name"});
        // Hash the password and create the user
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({userName, email, password: hashedPassword, created_at: new Date()});
        res.status(201).json({message: "User registered successfully"});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "User registration failed"});
    }
};

// User login
exports.login = async (req, res) => {
    const {email, password} = req.body;

    try {
        // Find the user by email
        const user = await User.findOne({where: {email}});
        if (!user) return res.status(404).json({error: "User not found"});

        // Compare the provided password with the hashed password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(401).json({error: "Invalid credentials"});

        // Generate a JWT token
        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: "1h"});
        res.status(200).json({token, message: "Login successful"});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Login failed"});
    }
};

exports.passwordRecovery = async (req, res) => {
    const {email} = req.body;

    try {
        const user = await User.findOne({where: {email}});
        if (!user) return res.status(404).json({error: "User not found"});

        // Generate a password reset token
        const resetToken = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: "15m"});

        // Set up the email transporter
        const transporter = nodemailer.createTransport({
            service: "gmail", auth: {
                user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS,
            },
        });

// Configure the email content
        const mailOptions = {
            from: process.env.EMAIL_USER, to: email, subject: "Password Recovery", text: `
        Hello ${user.userName},

        We received a request to reset your password for your account. 

        To reset your password, please click the link below or copy and paste it into your browser:

        http://localhost:${process.env.PORT}/reset.html

        Your token is as follows:

        ${resetToken}
        
        This will expire in 15 minutes.
        If you did not request a password reset, please ignore this email.

        Regards,
        Your Task Manager Team
    `,
        };


        // Send the email
        await transporter.sendMail(mailOptions);
        res.json({message: "Password recovery email sent"});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Password recovery failed"});
    }
};

exports.resetPassword = async (req, res) => {
    const {token, newPassword} = req.body;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findByPk(decoded.id);
        if (!user) return res.status(404).json({message: "Invalid Token"});
        // Hash the new password and update
        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.json({message: "Password reset successful"});
    } catch (error) {
        console.error(error);
        res.status(400).json({error: "Invalid or expired token"});
    }
};

exports.changePassword = async (req, res) => {
    const {currentPassword, newPassword} = req.body;
    const userId = req.user.id;  // Extracted from the token in authMiddleware

    try {
        // Find the user in the database
        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({error: "User not found"});

        // Verify the current password
        const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
        if (!isPasswordValid) return res.status(401).json({error: "Current password is incorrect"});

        // Hash the new password
        // Update the user's password
        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.json({message: "Password changed successfully"});
    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Password change failed"});
    }
};



