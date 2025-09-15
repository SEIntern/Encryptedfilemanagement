import express from 'express';
import auth from '../middleware/auth.js';
import { managerUsers, managerUserFiles, uploadFileStatus } from '../controllers/managerController.js';






const router = express.Router();

router.get("/users", auth, managerUsers);
router.get("/files", auth, managerUserFiles);
router.put("/filestatus/:id", auth, uploadFileStatus);




export default router;