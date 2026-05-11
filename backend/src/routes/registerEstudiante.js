import express from "express";
import registerEstudianteController from "../controllers/registerEstudianteController.js";

const router = express.Router();

router.route("/").post(registerEstudianteController.register);
router.route("/verifiCodeEmail").post(registerEstudianteController.verifyCode);

export default router;