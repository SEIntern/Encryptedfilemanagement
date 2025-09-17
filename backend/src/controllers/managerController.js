import User from '../models/User.js';
import File from '../models/File.js';
import { v2 as cloudinary } from 'cloudinary';



export const checkAuth = async (req, res) => {
  try {
    const manager = await User.findById(req.user.id).select("-password");
    res.json({ manager });
  } catch (err) {
    console.error("Error fetching manager data:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

export const managerUsers = async (req, res) => {
  try {
    // current logged-in manager email
    const managerEmail = req.user.email;
    console.log("Fetching users for managerEmail:", managerEmail);

    // find users where managerEmail matches
    const users = await User.find({ managerEmail });
    // console.log("Users found for manager:", users);

    res.json(users);
  } catch (err) {
    console.error("Error fetching manager users:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

export const managerGetUserFiles = async (req, res) => {
  try {
    const { userId } = req.params;
    const managerEmail = req.user.email;
    // console.log("Manager fetching files for userId:", userId);
    // console.log("Manager email:", managerEmail);

    // Verify that the user belongs to this manager
    const user = await User.findOne({ _id: userId, managerEmail: managerEmail });
    if (!user) {
      console.log("User not found or not assigned to this manager.");
      return res.status(403).json({ message: "Unauthorized: User not assigned to this manager." });
    }

    const files = await File.find({ owner: userId }).sort({ createdAt: -1 });
    console.log("Files found for user:", files);
    res.json(files);
  } catch (err) {
    console.error("Error fetching specific user files for manager:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}

export const managerGetAllPendingFiles = async (req, res) => {
  try {
    const managerEmail = req.user.email;

    console.log("Manager fetching ALL PENDING files. Manager email:", managerEmail);

    // 1️⃣ Find all users assigned to this manager
    const users = await User.find({ managerEmail }).select("_id");
    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No users assigned to this manager." });
    }

    const userIds = users.map((u) => u._id);

    // 2️⃣ Fetch only pending files for these users
    const files = await File.find({
      owner: { $in: userIds },
      status: "pending"
    })
      .populate("owner", "email") // include owner email
      .sort({ createdAt: -1 });

    console.log("Total pending files found:", files.length);
    res.json(files);
  } catch (err) {
    console.error("Error fetching all pending files for manager:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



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