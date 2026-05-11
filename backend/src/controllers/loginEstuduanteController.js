import estudianteModel from "../models/estudiantes.js";
import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import { config } from "../../config.js";

const loginEstudianteController = {};

loginEstudianteController.login = async (req, res) => {
    const {email, password} = req.body;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: "Correo inválido" });
    }

    try {
        const estudianteFound = await estudianteModel.findOne({email});
        if(!estudianteFound) {
            return res.status(400).json({message: "estudiante not found"});
        }

        if(estudianteFound.timeOut && estudianteFound.timeOut >Date.now()) {
            return res.status(403).json ({message: "cuenta bloquiada"});
        }

        const isMatch = await bcrypt.compare(password, estudianteFound.password);
        console.log("AKJL;$DHF;KLASJDKFL" + isMatch);
        if(!isMatch) {
            console.log("ENTRAR");
            estudianteFound.loginAttemps = (estudianteFound.loginAttemps || 0) +1;
             if(estudianteFound.loginAttemps >= 5) {
                estudianteFound.timeOut = Date.now() + 5*60*1000;
                estudianteFound.loginAttemps = 0;
                await estudianteFound.save();
                return res.status(403).json({message: "cuenta bloquiada por muchos intentos"});
            }
            await estudianteFound.save();
            return res.status(401).json({message: "password not match"});
        }
        estudianteFound.loginAttemps = 0;
        estudianteFound.timeOut = null;
        const token = jsonwebtoken.sign(
            {id: estudianteFound._id, userType: "estudiante"},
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

export default loginEstudianteController;