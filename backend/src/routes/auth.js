import express from "express";
import auth from "../middleware/auth.js";
import { signup, login, forgotPassword, changePassword } from "../controllers/authController.js";

const router = express.Router();



router.post("/signup", signup);
router.post("/login", login);
router.post("/forgotpassword", forgotPassword);
router.post("/changepassword", auth, changePassword);

export default router;
