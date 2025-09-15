import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import fileRoutes from './routes/files.js';
import SuperAdmin from './routes/SAauth.js';
import adminRoutes from './routes/admin.js';
import managerRoutes from './routes/manager.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/superadmin', SuperAdmin);
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/manager', managerRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
