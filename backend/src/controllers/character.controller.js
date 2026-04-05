import { CharacterModel } from "../models/character.model.js";


export const getFavoriteCharacters = async (req, res) => {
    try {
        const favoriteCharacter = await CharacterModel.findAll();

        if (!favoriteCharacter) {
            return res.status(404).json({ message: 'No se encontraron personajes' });
        };

        res.status(200).json(favoriteCharacter);
    } catch (error) {
        console.log(error);
    }
}

export const createFavoriteCharacters = async (req, res) => {
    try {
        await CharacterModel.create(req.body);

        res.status(200).json({ message: 'Personaje agregado a favoritos' });
    } catch (error) {
        console.log(error);
    }
}

export const updateFavoriteCharacters = async (req, res) => {
    try {
        await CharacterModel.update(req.body, { where: { id: req.params.id } });

        res.status(200).json({ message: 'Personaje actualizado' });
    } catch (error) {
        console.log(error);
    }
}

export const deleteFavoriteCharacters = async (req, res) => {
    try {
        await CharacterModel.destroy({ where: { id: req.params.id } });

        res.status(200).json({ message: 'Personaje eliminado' });
    } catch (error) {
        console.log(error);
    }
}


