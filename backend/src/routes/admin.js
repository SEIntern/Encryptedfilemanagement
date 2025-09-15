import express from "express";
import auth from "../middleware/auth.js";
import adminOnly from "../middleware/adminOnly.js";
import { adminlogin, adminsignup, createUser, getAllUsers, getUserFile, userSignUpRequest } from "../controllers/adminController.js";


const router = express.Router();

router.post('/signup', adminsignup);
router.post('/login', adminlogin);
router.post("/createuser",auth, adminOnly, createUser);
router.put("/status/:id", auth, userSignUpRequest );
router.get('/users', auth, adminOnly, getAllUsers);
router.get('/users/:userId/files', auth, adminOnly, getUserFile );


export default router;



