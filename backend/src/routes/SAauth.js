import express from "express";
import { SuperAdminlogin, AdminSignUpRequest, getAllAdmins } from "../controllers/superadminController.js";
import SAonly from "../middleware/SAonly.js";
import auth from "../middleware/auth.js";

const router = express.Router();


router.post('/login', SuperAdminlogin);
router.put("/status/:id",auth, SAonly, AdminSignUpRequest );
router.get("/admins", auth, SAonly, getAllAdmins);
router.get("/check-auth", auth, SAonly, async (req, res) => {
  try {
    res.json({ superAdmin: req.user }); // Assuming req.user is populated by auth middleware
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;