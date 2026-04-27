import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";


export const CharacterModel = sequelize.define(
    'Character', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false
    },
    avatarSrc: {
        type: DataTypes.STRING,
        allowNull: false
    },
    bounty: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    apiId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}
);