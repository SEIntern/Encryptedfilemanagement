import express from 'express';
import multer from 'multer';
import auth from '../middleware/auth.js';
import dotenv from 'dotenv';
import { uploadFile, getUserFiles, downloadFile, deleteFile } from '../controllers/fileController.js';
dotenv.config();


const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });



router.post("/upload", auth, upload.single("file"), uploadFile);
router.get('/files', auth, getUserFiles);
router.get('/download/:id', auth, downloadFile);
router.delete('/delete/:id', auth, deleteFile);


export default router;