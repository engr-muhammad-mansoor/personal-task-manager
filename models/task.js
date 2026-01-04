module.exports = (sequelize, DataTypes) => {
    const {User} = require("../models/user");
    const Task = sequelize.define("Task", {
        id: {
            type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true
        }, user_id: {
            type: DataTypes.INTEGER, allowNull: false, references: {
                model: "Users", key: "id"
            }, onDelete: "CASCADE"
        }, task: {
            type: DataTypes.STRING, allowNull: false
        }, completed: {
            type: DataTypes.BOOLEAN, defaultValue: false
        }, completed_on: {
            type: DataTypes.DATE, allowNull: true
        }, priority: {
            type: DataTypes.ENUM("low", "medium", "high"), defaultValue: "medium"
        }, due_date: {
            type: DataTypes.DATE, allowNull: true
        }, created_at: {
            type: DataTypes.DATE, defaultValue: DataTypes.NOW
        }
    }, {
        timestamps: false, tableName: "Tasks"
    });

    Task.associate = models => {
        Task.belongsTo(User, {foreignKey: "user_id"});
    };

    return Task;
};
