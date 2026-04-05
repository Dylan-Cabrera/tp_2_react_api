import { Sequelize } from "sequelize";
import dotenv from 'dotenv';

dotenv.config()

export const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT
}
);

export const StartDB = async () => {
    try {
        await sequelize.sync({ alter: true });
        await sequelize.authenticate();
        console.log('Conexion a la base de datos exitosa');
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error);
        process.exit(1)
    }
};