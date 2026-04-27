import { CharacterModel } from "../models/character.model.js";


export const getFavoriteCharacters = async (req, res) => {
    try {
        const favoriteCharacter = await CharacterModel.findAll({where: {userId: req.user.id}});

        if (!favoriteCharacter) {
            return res.status(404).json({ message: 'No se encontraron personajes' });
        };

        res.status(200).json(favoriteCharacter);
    } catch (error) {
        console.log(error);
    }
}

export const createFavoriteCharacters = async (req, res) => {
    const { id, name, description, avatarSrc, bounty, apiId } = req.body;

    try {
        const favoriteCharacter = await CharacterModel.findAll({ where: { name: name } });
        if (favoriteCharacter.length > 0) {
            return res.status(400).json({ message: 'El personaje ya está en favoritos' });
        }

        await CharacterModel.create({ id, name, description, avatarSrc, bounty: parseInt(bounty), apiId, userId: req.user.id });
        res.status(200).json({ message: 'Personaje agregado a favoritos' });
    } catch (error) {
        console.log(error);
    }
}

export const updateFavoriteCharacters = async (req, res) => {
    const { name, description, avatarSrc, bounty, apiId } = req.body;
    try {
        const favoriteCharacter = await CharacterModel.findAll({ where: { id: req.params.id } });
        if (favoriteCharacter.length === 0) {
            return res.status(404).json({ message: 'No se encontró el personaje' });
        }

        await CharacterModel.update({ name, description, avatarSrc, bounty }, { where: { id: req.params.id } });
        res.status(200).json({ message: 'Personaje actualizado' });
    } catch (error) {
        console.log(error);
    }
}

export const deleteFavoriteCharacters = async (req, res) => {
    try {
        const favoriteCharacter = await CharacterModel.findAll({ where: { id: req.params.id } });
        if (favoriteCharacter.length === 0) {
            return res.status(404).json({ message: 'No se encontró el personaje' });
        }
        await CharacterModel.destroy({ where: { id: req.params.id } });

        res.status(200).json({ message: 'Personaje eliminado' });
    } catch (error) {
        console.log(error);
    }
}


