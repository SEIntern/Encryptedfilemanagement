import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import nodemailer from 'nodemailer';  
import dotenv from 'dotenv';
dotenv.config();

export const SuperAdminlogin = async (req, res) => {
  const { email, password } = req.body;

  if (
    email === process.env.Super_ADMIN_EMAIL &&
    password === process.env.Super_ADMIN_PASS
  ) {
    const token = jwt.sign(
      { email, role: 'super_admin' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    return res.json({ token, role: 'super_admin' });
  }
  return res.status(401).json({ message: 'Invalid super_admin credentials' });
}


export const AdminSignUpRequest = async (req, res) => {
  try {
    const { action } = req.body; 
    const admin = await Admin.findById(req.params.id);

    if (!admin) {
      return res.status(404).json({ message: "User not found" });
    }

    if (action === "approve") {
      admin.status = "approved";
      await admin.save();
    } else if (action === "reject") {
      await Admin.findByIdAndDelete(req.params.id);
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }

    // Mailer config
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
      text = `Hello,\n\nYour Admin account has been approved. You can now login.\n\nPlease use your registered email to log in and set your password.\n\nRegards,\nSuperAdmin`;
    } else {
      subject = "Your account has been rejected";
      text = `Hello,\n\nSorry, your account request has been rejected. Your credentials have been removed from our system.\n\nRegards,\nAdmin`;
    }

    await transporter.sendMail({
      from: `"SuperAdmin" <${process.env.EMAIL_USER}>`,
      to: admin.email,
      subject,
      text,
    });

    res.json({
      message:
        action === "approve"
          ? "User approved & email sent successfully"
          : "User rejected, credentials deleted & email sent",
      status: action === "approve" ? "approved" : "deleted",
    });
  } catch (err) {
    console.error("Status update error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find({}); // Fetch all admins
    res.json(admins);
  } catch (err) {
    console.error("Error fetching admins:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

