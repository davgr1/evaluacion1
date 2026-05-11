import express from "express";
import loginEstudiantesController from "../controllers/loginEstuduanteController.js"

const router = express.Router();

router.route("/").post(loginEstudiantesController.login);

export default router;