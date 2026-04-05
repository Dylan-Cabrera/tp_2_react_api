import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";


export const CharacterModel = sequelize.define(
    'Character', {
    api_id: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    comment: {
        type: DataTypes.STRING,
        allowNull: false
    }
}
);