import express from 'express'
import dotenv from 'dotenv'
import { StartDB } from './src/config/database.js';
import characterRouter from './src/routes/character.routes.js';


dotenv.config();
const app = express();
const port = process.env.PORT;

StartDB();
app.use(express.json());
app.use("onepice/", characterRouter)

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
