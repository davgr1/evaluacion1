import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import estudianteModel from "../models/estudiantes.js"
import { config } from "../../config.js";

const resgisterEstudianteController = {};

resgisterEstudianteController.register = async (req, res) => {
    const {
         name,
        lastName,
        email,
        password,
        birthdate,
        speciality_id,
        carnet,
        phone,
        isVerified,
    } = req.body;

    try {
        const existsEstudiante = await estudianteModel.findOne({email});

        if(existsEstudiante) {
            return res.status(400).json({message: "estudiante already exist"});
        }

        const randomNumber = crypto.randomBytes(3).toString("hex");
        const passwordHash = await bcryptjs.hash(password, 10);
        const token = jsonwebtoken.sign(
            {randomNumber,
                name,
            lastName,
            email,
            password,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified,
            },
            config.JWT.secret,
            {expiresIn: "15m"}
        );
        res.cookie("ResistrationCookie", token,{maxAge: 15*60*1000})
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                use: config.email.user_email,
                pass: config.email.user_password
            }
        })

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "verificacion de cuenta",
            text: "para verification de cuenta, utiliza codigo" + randomNumber + "expira en 15 minutos"
        }
        transporter.MailMessage.sendMail(emailOptions, (error, info) => {
            if(error){
                console.log("error" + error);
                return res.status(500).json({message: "error sending email"})
            }
            return res.status(200).json({message: "email sent"})
        })
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "internal server error"});
    }
};

resgisterEstudianteController.verifyCode = async (req, res) => {
    try {
        const {verificationCode} = req.body;
        const token = jsonwebtoken.verify(token, config.JWT.secret);
        const {
           randomNumber: stroredCode,
            name,
            lastName,
            email,
            password,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified,
        } = decoded;

        if (verificationCode !== stroredCode) {
            return res.status(400).json({message: "invalidCode"})
        }

        const newEstudiante = new estudianteModel({
             name,
            lastName,
            email,
            password,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified: true,
        });
        await newEstudiante.save();
        res.clearCookie("registrarionCookie")
        return res.status(200).json({message: "estudiabte registrado"});
    } catch {
        console.log("error" + error)
        return res.status(500).json({message: "internal server error"});
    }
};

export default resgisterEstudianteController;