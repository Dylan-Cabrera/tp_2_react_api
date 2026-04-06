import express from 'express'
import dotenv from 'dotenv'
import { StartDB } from './src/config/database.js';
import characterRouter from './src/routes/character.routes.js';
import cors from "cors"


dotenv.config();
const app = express();
const port = process.env.PORT;
const corsConfig = {
    origin: 'http://localhost:5173',
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: 'Content-Type',
};
app.use(cors(corsConfig));


StartDB();
app.use(express.json());
app.use("/onepiece", characterRouter)


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
