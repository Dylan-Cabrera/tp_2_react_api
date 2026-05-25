import { hash, comparePassword } from "../helpers/bcrypt.helper.js";
import { UserModel } from "../models/user.model.js";
import { newToken } from "../helpers/jwt.helper.js";

export const register = async (req, res) => {
    try {
    const {username, password, email} = req.body

    const hashedPassword = await hash(password)

    await UserModel.create({username, password: hashedPassword, email})

    return res.status(201).json({msg: "Usuario creado correctamente"})
    } catch (error) {
        console.log(error)
        res.status(500).json({msg: "Error interno del servidor"})
    }
}

export const login = async (req, res) => {
    try {
        const {username, password, email} = req.body;

        const user = UserModel.findOne({username: username});

        const verifyUser = await comparePassword(password, user.password);

        if (!verifyUser) {
            return res.status(401).json({msg: "Credenciales Invalidas"})
        }

        const token = newToken(user);

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 1000*60*60
        });

        res.status(200).json({
            msg: "usuario loggeado correctamente"
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({msg: "Error interno del servidor"})
    }
}

export const logout  = async (req,res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({
            msg: "Logout exitoso"
        })
    } catch (error) {
        res.status(500).json({
            msg: "Error interno del servidor"
        });
        console.log(error);
    }
};

export const getProfile  = async (req,res) => {
    try {
        // req.user viene del middleware auth que decodifica el JWT
        // El token contiene { id, username } según jwt.helper.js
        res.status(200).json({ username: req.user.username })
    } catch (error) {
        res.status(500).json({
            msg: "Error interno del servidor"
        });
        console.log(error);
    }
};