import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";


export const UserModel = sequelize.define(
    'User', {
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
}
);