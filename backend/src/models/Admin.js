import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
  
  companyname: { type: String, required: true, unique: true },
  
  email: { type: String, required: true, unique: true },
  
  password: { type: String, required: true }, 
  
  role: {
    type: String,
    default: 'admin',
  },
  
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending', 
  },
  
  payment: {
    type: Boolean,
    default: false,   
  },
  
  duration: {
    type: Number,
    default: 0,   
  },
  
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Admin', adminSchema);
