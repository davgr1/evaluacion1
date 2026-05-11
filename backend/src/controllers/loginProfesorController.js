import profesoresModel from "../models/profesores.js";
import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import { config } from "../../config.js";

const loginProfesoresController = {};

loginProfesoresController.login = async (req, res) => {
    const {email, password} = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: "Correo inválido" });
    }

    try {
        const profesorFound = await profesoresModel.findOne({email});
        if(!profesorFound) {
            return res.status(400).json({message: "estudiante not found"});
        }

        if(profesorFound.timeOut && profesorFound.timeOut >Date.now()) {
            return res.status(403).json ({message: "cuenta bloquiada"});
        }

        const isMatch = await bcrypt.compare(password, profesorFound.password);
        console.log("AKJL;$DHF;KLASJDKFL" + isMatch);
        if(!isMatch) {
            console.log("ENTRAR");
            profesorFound.loginAttemps = (profesorFound.loginAttemps || 0) +1;
             if(profesorFound.loginAttemps >= 5) {
                profesorFound.timeOut = Date.now() + 5*60*1000;
                profesorFound.loginAttemps = 0;
                await profesorFound.save();
                return res.status(403).json({message: "cuenta bloquiada por muchos intentos"});
            }
            await profesorFound.save();
            return res.status(401).json({message: "password not match"});
        }
        profesorFound.loginAttemps = 0;
        profesorFound.timeOut = null;
        const token = jsonwebtoken.sign(
            {id: profesorFound._id, userType: "estudiante"},
            config.JWT.secret,
            {expiresIn: "30d"}
        );

        res.cookie("authCookie", token);
        return res.status(200).json({message: "login exitoso"});
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "internal server error"});
    }
};

export default loginProfesoresController;