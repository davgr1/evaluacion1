import express from "express";
import registerProfesorController from "../controllers/registerProfesorController.js";

const router = express.Router();

router.route("/").post(registerProfesorController.register);
router.route("/verifiCodeEmail").post(registerProfesorController.verifyCode);

export default router;