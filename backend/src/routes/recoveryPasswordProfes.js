import express from "express";
import recoveryPasswordProfes from "../controllers/recoveryPasswordProfeController.js"

const router = express.Router();

router.route("/requestCode").post(recoveryPasswordProfes.requestCode);
router.route("/verifyCode").post(recoveryPasswordProfes.verifyCode);
router.route("/newPassword").post(recoveryPasswordProfes.newPassword);

export default router;