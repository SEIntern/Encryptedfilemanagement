import express from "express";
import auth from "../middleware/auth.js";
import { signup, login, forgotPassword, changePassword } from "../controllers/authController.js";

const router = express.Router();



router.post("/signup", signup);
router.post("/login", login);
router.post("/forgotpassword", forgotPassword);
router.post("/changepassword", auth, changePassword);
router.get("/check-auth", auth, async (req, res) => {
  try {
    res.json({ user: req.user });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});



export default router;
