import express from 'express';
import auth from '../middleware/auth.js';
import { managerUsers, managerGetUserFiles, managerGetAllPendingFiles,uploadFileStatus, } from '../controllers/managerController.js';






const router = express.Router();

router.get("/users", auth, managerUsers);
router.get("/users/:userId/files", auth, managerGetUserFiles);
router.get('/files', auth, managerGetAllPendingFiles);
router.put("/filestatus/:id", auth, uploadFileStatus);




export default router;