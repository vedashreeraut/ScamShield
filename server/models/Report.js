import mongoose from 'mongoose';

export const TYPES = ['phone', 'upi', 'url', 'email'];
export const STATUSES = ['pending', 'verified', 'rejected'];

const schema = new mongoose.Schema({
  type: { type: String, enum: TYPES, required: true },
  value: { type: String, required: true, trim: true, lowercase: true, maxlength: 200, index: true },
  description: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
  status: { type: String, enum: STATUSES, default: 'pending' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  confirmations: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

export default mongoose.model('Report', schema);
