import mongoose from 'mongoose';

export async function connectDB(uri) {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('\nCould not connect to MongoDB.');
    console.error('→ Local: start MongoDB, or set MONGODB_URI in server/.env');
    console.error('→ Cloud: use a free Atlas URI — see SETUP-WINDOWS.md\n');
    throw err;
  }
}
