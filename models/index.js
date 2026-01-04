const {Sequelize, DataTypes} = require("sequelize");
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST, dialect: process.env.DB_DIALECT || "mysql", logging: process.env.DB_LOGGING === "true",  // Convert to Boolean
    timezone: process.env.DB_TIMEZONE || "+00:00"  // Default to UTC if not specified
});

const User = require("./user")(sequelize, DataTypes);
const Task = require("./task")(sequelize, DataTypes);

const db = {sequelize, Sequelize, User, Task};
module.exports = db;
