import { Router } from "express";
import { getFavoriteCharacters, createFavoriteCharacters, updateFavoriteCharacters, deleteFavoriteCharacters } from "../controllers/character.controller.js";
import { auth } from "../middlewares/auth.middleware.js";

const characterRouter = Router();

characterRouter.get('/favorite-characters', getFavoriteCharacters);
characterRouter.post('/favorite-characters', auth, createFavoriteCharacters);
characterRouter.put('/favorite-characters/:id', auth, updateFavoriteCharacters);
characterRouter.delete('/favorite-characters/:id', auth, deleteFavoriteCharacters);

export default characterRouter;
