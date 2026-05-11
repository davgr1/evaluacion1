import express from "express";
import ProfesoresController from "../controllers/profesoresController.js"

const router = express.Router();

router.route("/")
.get(ProfesoresController.getProfesor);

router.route("/:id")
.put(ProfesoresController.updateProfesor)
.delete(ProfesoresController.deleteProdesor);

export default router;