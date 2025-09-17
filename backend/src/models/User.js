import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'manager'],
    default: 'user',
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },
  managerEmail: {
    type: String,
    required: function() {
      return this.role === 'user';
    },
    validate: {
      validator: function(value) {
        if (this.role === "user") {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }
        return true;
      },
      message: props => `${props.value} is not a valid email!`
    }
  }
}, {
  timestamps: true, 
});

export default mongoose.model('User', userSchema);