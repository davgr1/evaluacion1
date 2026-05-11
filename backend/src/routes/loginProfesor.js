import express from "express";
import loginProfesorController from "../controllers/loginProfesorController.js"

const router = express.Router();

router.route("/").post(loginProfesorController.login);

export default router;