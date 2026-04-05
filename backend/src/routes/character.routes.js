import { Router } from "express";
import { getFavoriteCharacters, createFavoriteCharacters, updateFavoriteCharacters, deleteFavoriteCharacters } from "../controllers/character.controller.js";

const characterRouter = Router();

characterRouter.get('/favorite-characters', getFavoriteCharacters);
characterRouter.post('/favorite-characters', createFavoriteCharacters);
characterRouter.put('/favorite-characters/:id', updateFavoriteCharacters);
characterRouter.delete('/favorite-characters/:id', deleteFavoriteCharacters);

export default characterRouter;
