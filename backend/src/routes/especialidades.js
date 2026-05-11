import express from "express";
import especialidadesController from "../controllers/especialidadesController.js"

const router = express.Router();

router.route("/")
.get(especialidadesController.getEspecialidad)
.post(especialidadesController.insertEspecialidad);


router.route("/:id")
.put(especialidadesController.updateEspecialedad)
.delete(especialidadesController.deleteEspecialidad);

export default router;