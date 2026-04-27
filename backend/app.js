import express from 'express'
import dotenv from 'dotenv'
import { StartDB } from './src/config/database.js';
import characterRouter from './src/routes/character.routes.js';
import cors from "cors"
import cookieParser from 'cookie-parser';
import { authRouter } from './src/routes/auth.routes.js';


dotenv.config();
const app = express();
const port = process.env.PORT;
const corsConfig = {
    origin: 'http://localhost:5173',
    credentials: true,
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: ['Content-Type', 'Authorization']
    
};
app.use(cors(corsConfig));



StartDB();
app.use(express.json());
app.use(cookieParser())
app.use("/onepiece", characterRouter)
app.use("/onepiece", authRouter)


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
