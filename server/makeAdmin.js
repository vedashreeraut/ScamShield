import mongoose from 'mongoose';
import User from './models/User.js';

await mongoose.connect(process.env.MONGO_URI);
const user = await User.findOneAndUpdate({ email: process.argv[2] }, { isAdmin: true });
console.log(user ? 'Done. Log in again.' : 'No user with that email');
await mongoose.disconnect();
