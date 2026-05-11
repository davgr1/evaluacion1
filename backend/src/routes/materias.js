import express from "express";
import materiasController from "../controllers/materiasController.js"

const router = express.Router();

router.route("/")
.get(materiasController.getMateria)
.post(materiasController.insertMateria);

router.route("/:id")
.put(materiasController.updateMateria)
.delete(materiasController.deleteMateria);

export default router;