const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  university: { type: String, required: true },
  profilePhoto: { type: String, default: '' },
  contact: { type: String },
  role: { type: String, default: 'student' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
