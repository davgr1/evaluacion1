import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import HTMLRecoveryEmail from "../utils/sendMailRecovery.js";
import { config } from "../../config.js";
import profesorModel from "../models/profesores.js";

const recoveryPasswordProfesController ={};
 recoveryPasswordProfesController.requestCode = async (req, res) => {
    try {
    const {email} = req.body;
    const userFound = await profesorModel.findOne({email});
    if (!userFound) {
        return res.status(404).json({message: "user not found"});
    }
    const randomCode = crypto.randomBytes(3).toString("hex")
    const token = jsonwebtoken.sign(
        {email, randomCode, userType: "profesor", verified: false},
        config.JWT.secret,
        {expiresIn: "15m"}
    );
    res.cookie("recoveryCookie", token, {maxAge: 15*60*1000});
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: config.email.user_email,
            pass: config.email.user_password
        }
    })
    const mailOptions = {
        from: config.email.user_email,
        to: email,
        subject: "codigo de recuperacion",
        body: "el codigo expira en 15 minutos",
        html: HTMLRecoveryEmail(randomCode)
    }
    transporter.sendMail(mailOptions, (error, info) => {
        if(error) {
            console.log("error" + error)
            return res.status(400).json({message: "error seding error"});
        }
        return res.status(200).json({message: "email sent"});
    });
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message:"internal server error"});
    }
};

recoveryPasswordProfesController.verifyCode = async (req, res) => {
    try {
        const {code} = req.body;
        const token = req.cookie.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
        if (code!== decoded.randomCode) {
            return res.status(400).json({message: "invalis code"});
        }
        const newToken = jsonwebtoken.sign(
            {email: decoded.email, userType: "profesor", verified: true},
            config.JWT.secret,
            {expiresIn: "15m"},
        );
        res.cookie("recoveryCookie", newToken, {maxAge: 15*60*1000});
        return res.status(200).json({message: "code verified seccess fully"});
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "internal server error"});
    }
};

recoveryPasswordProfesController.newPassword = async (req,res) =>{
    try {
        const {newPassword, confirNewPassword} = req.body;
        if(newPassword !== confirNewPassword){
            return res.status(400).json({message: " password doesnt match"})
        }
        const token = req.cookie.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
        if(!decoded.verified) {
            return res.status(400).json({message: "code noy verified"});
        }
        const passwordHash = await bcryptjs.hash(newPassword, 10);
        await profesorModel.findOneAndUpdate (
            {email: decoded.email},
            {password: passwordHash},
            {new: true},
        );
        res.clearCookie("recoveryCookie");
        return res.status(200).json({message: "password update"});
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "internal server error"})
    }
};

export default recoveryPasswordProfesController;