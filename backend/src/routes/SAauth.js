import express from "express";
import { SAlogin, AdminSignUpRequest } from "../controllers/superadminController.js";
import SAonly from "../middleware/SAonly.js";
import auth from "../middleware/auth.js";

const router = express.Router();


router.post('/login', SAlogin);
router.put("/status/:id",auth, SAonly, AdminSignUpRequest );

export default router;