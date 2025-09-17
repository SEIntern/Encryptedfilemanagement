import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import User from "../models/User.js";
import File from "../models/File.js";
import AdminKey from "../models/AdminKey.js";
import dotenv from "dotenv";
import cloudinary from "cloudinary";
dotenv.config();

import Admin from "../models/Admin.js";



export const adminsignup = async (req, res) => {
 const { companyname, email, password } = req.body;
 console.log(req.body);
  try {
    const existing = await Admin.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = new Admin({
      companyname,
      email,
      password: hashed,
      status: "pending",  
    });

    await user.save();

    res.status(201).json({
      message: "Signup request submitted. Waiting for SuperAdmin approval.",
    });
  } catch (err) {
    console.error("Admin Signup error:", err);
    res.status(500).json({ message: "Admin signup error" });
  }
}

export const adminlogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Check approval status
    if (admin.status === "pending") {
      return res.status(403).json({ message: "Your account is pending approval." });
    }
    if (admin.status === "rejected") {
      return res.status(403).json({ message: "Your signup request was rejected." });
    }

    // Only approved admin get tokens
    const token = jwt.sign(
      { id: admin._id, email: admin.email, role: admin.role, status: admin.status, payment: admin.payment }, // Added payment to token
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    res.json({ token, admin: { id: admin._id, email: admin.email, role: admin.role, status: admin.status, payment: admin.payment } }); // Return admin object
  } catch (err) {
    console.error("admin Login error:", err);
    res.status(500).json({ message: "admin Server error" });
  }
}

export const createUser = async (req, res) => {
  const { email, password, role, managerEmail } = req.body;

  try {
    // check if exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // hash and save
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({
      email,
      password: hashed,
      role,
      status: "approved", // user created = auto-approved
      managerEmail: role === "user" ? managerEmail || "" : "", // only for employees
    });
    await user.save();

    // transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // send email
    await transporter.sendMail({
      from: `"Admin" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Account Credentials",
      text: `Hello,\n\nYour account has been created and approved.\n\nEmail: ${email}\nPassword: ${password}\nRole: ${role}\n${
        managerEmail ? `Manager: ${managerEmail}\n` : ""
      }\n\nPlease change your password after first login.`,
    },1000);

    // console.log("Email sent to", email);

    res
      .status(201)
      .json({ message: "User created, approved & credentials sent via email" });
  } catch (err) {
    console.error("Admin create-user error:", err);
    res.status(500).json({ message: "Server error" });
  }
}


export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // exclude password field
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
}


export const getUserFile = async (req, res) => {
  try {
    const { userId } = req.params;

    // get all files of that user
    const files = await File.find({ owner: userId })
      .sort({ createdAt: -1 })
      .populate('owner', 'email username');

    if (!files || files.length === 0) {
      return res.status(404).json({ message: 'No files found for this user' });
    }

    // fetch keys for those files
    const fileIds = files.map(f => f._id);
    const keys = await AdminKey.find({ file: { $in: fileIds } });

    // merge file + key + url
    const response = files.map(file => {
      const keyDoc = keys.find(k => k.file.toString() === file._id.toString());
      const url = cloudinary.url(file.public_id, {
        resource_type: "raw",
        secure: true,
      });
      return {
        ...file.toObject(),
        encryptionKey: keyDoc ? keyDoc.encryptionKey : null,
        url, //  add signed Cloudinary download URL
      };
    });

    res.json(response);
  } catch (err) {
    console.error("Error fetching admin files:", err);
    res.status(500).json({ message: 'Server error', error: err });
  }
}

export const userSignUpRequest = async (req, res) => {
  try {
    const { action, managerEmail } = req.body; // also accept managerEmail
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (action === "approve") {
      user.status = "approved";

      // If user is employee, save managerEmail
      if (user.role === "user" && managerEmail) {
        user.managerEmail = managerEmail;
      }

      await user.save();
    } else if (action === "reject") {
      // Delete the user entirely
      await User.findByIdAndDelete(req.params.id);
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }

    //  Send mail according to action
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    let subject, text;
    if (action === "approve") {
      subject = "Your account has been approved";
      text = `Hello,\n\nYour account has been approved. You can now login.${user.role === "user" && managerEmail
          ? `\n\nYour assigned manager: ${managerEmail}`
          : ""
        }\n\nRegards,\nAdmin`;
    } else {
      subject = " Your account has been rejected";
      text = `Hello,\n\nSorry, your account request has been rejected. Your credentials have been removed from our system.\n\nRegards,\nAdmin`;
    }

    await transporter.sendMail({
      from: `"Admin" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject,
      text,
    });

    res.json({
      message:
        action === "approve"
          ? "User approved & email sent successfully"
          : "User rejected, credentials deleted & email sent",
      status: action === "approve" ? "approved" : "deleted",
      managerEmail: user.managerEmail || null,
    });
  } catch (err) {
    console.error("Status update error:", err);
    res.status(500).json({ message: "Server error" });
  }
}