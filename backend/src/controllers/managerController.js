import User from '../models/User.js';
import File from '../models/File.js';
import { v2 as cloudinary } from 'cloudinary';



export const managerUsers = async (req, res) => {
  try {
    // current logged-in manager email
    const managerEmail = req.user.email;

    // find users where managerEmail matches
    const users = await User.find({ managerEmail });

    res.json(users);
  } catch (err) {
    console.error("Error fetching manager users:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}


export const managerUserFiles = async (req, res) => {
  try {
    const files = await File.find({
      approvedBy: req.user.email, // manager ke email ke hisaab se
      status: "pending",
    }).populate("owner", "email");

    res.json(files);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
}


export const uploadFileStatus = async (req, res) => {
  try {
    const { action } = req.body; // "approve" | "reject"
    const file = await File.findById(req.params.id).populate("owner");

    if (!file) return res.status(404).json({ message: "File not found" });

    if (action === "approve") {
      file.status = "approved";
      file.approvedBy = req.user.email;
      await file.save();

      return res.json({
        message: "File approved successfully",
        status: file.status,
        approvedBy: file.approvedBy,
      });
    }

    if (action === "reject") {
      // Delete from Cloudinary
      try {
        await cloudinary.uploader.destroy(file.public_id, {
          resource_type: "raw",
        });
      } catch (cloudErr) {
        console.error("❌ Cloudinary delete error:", cloudErr);
      }

      // Delete from DB
      await File.deleteOne({ _id: file._id });

      return res.json({
        message: "File rejected and deleted successfully",
        status: "rejected",
        approvedBy: req.user.email,
      });
    }

    return res.status(400).json({ message: "Invalid action" });
  } catch (err) {
    console.error("❌ File status update error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}