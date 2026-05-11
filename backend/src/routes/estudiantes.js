import express from "express";
import estudiantesController from "../controllers/estudiantesController.js"

const router = express.Router();

router.route("/")
.get(estudiantesController.getEstudiante);

router.route("/:id")
.put(estudiantesController.updateEstudiante)
.delete(estudiantesController.deleteEstudiante);

export default router;