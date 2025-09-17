import { v2 as cloudinary } from "cloudinary";
import User from "../models/User.js";
import File from "../models/File.js";
import AdminKey from "../models/AdminKey.js";
import dotenv from "dotenv";
dotenv.config();


// console.log("CLOUDINARY_CLOUD_NAME:", process.env.CLOUDINARY_CLOUD_NAME);
// console.log("CLOUDINARY_API_KEY:", process.env.CLOUDINARY_API_KEY);
// console.log("CLOUDINARY_API_SECRET:", process.env.CLOUDINARY_API_SECRET);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});


export const uploadFile = async (req, res) => {
  // console.log("req.file:", req.file);
  // console.log("req.body:", req.body);
  // console.log("cloud name:", process.env.CLOUDINARY_CLOUD_NAME);
  // console.log("api key:", process.env.CLOUDINARY_API_KEY);
  // console.log("api secret:", process.env.CLOUDINARY_API_SECRET);
  

  const { originalname, buffer } = req.file;
  const { iv, encryptionKey } = req.body;

  try {
    const base64String = buffer.toString();
    const encryptedBuffer = Buffer.from(base64String, "base64");

    // find logged-in user & their assigned manager
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: "raw", folder: "encrypted_files" },
      async (error, result) => {
        if (error)
          return res.status(500).json({ message: "Cloudinary error", error });

        const file = new File({
          public_id: result.public_id,
          original_filename: originalname,
          owner: req.user.id,
          iv,
          status: "pending",
          approvedBy: user.managerEmail || null, //  assigned manager email
        });
        await file.save();

        // Save AdminKey for admin access
        await AdminKey.create({
          user: req.user.id,
          file: file._id,
          encryptionKey,
        });

        res.status(201).json({
          message: "File uploaded (pending manager approval)",
          file,
        });
      }
    );

    uploadStream.end(encryptedBuffer);
  } catch (err) {
    console.error("File upload error:", err);
    res.status(500).json({
      message: "Server error",
      error: err.message,
      stack: err.stack,
    });
  }
}

export const getUserFiles = async (req, res) => {
  try {
    console.log("Fetching files for user ID:", req.user.id);
    const files = await File.find({ owner: req.user.id }).sort({ createdAt: -1 });
    console.log("Files found:", files);
    res.json(files);
  } catch (err) {
    console.error("Error fetching user files:", err);
    res.status(500).json({ message: 'Server error' });
  }
}

export const downloadFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file || file.owner.toString() !== req.user.id)
      return res.status(404).json({ message: 'File not found' });
    const url = cloudinary.url(file.public_id, { resource_type: 'raw', secure: true });
    res.json({ url, iv: file.iv, original_filename: file.original_filename });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
}

export const deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file || file.owner.toString() !== req.user.id) {
      return res.status(404).json({ message: 'File not found' });
    }
    await cloudinary.uploader.destroy(file.public_id, { resource_type: 'raw' });
    await file.deleteOne();
    res.json({ message: 'File deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
}