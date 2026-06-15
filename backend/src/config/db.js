import mongoose from 'mongoose';

const connectDB = async () => {
  const maxRetries = 5;
  let attempt = 0;

  while (attempt < maxRetries) {
    try {
      const conn = await mongoose.connect(process.env.MONGO_URI);
      console.log(`✅ MongoDB connected: ${conn.connection.host}`);

      mongoose.connection.on('disconnected', () => {
        console.warn('⚠️  MongoDB disconnected. Attempting reconnect...');
        setTimeout(connectDB, 3000);
      });

      mongoose.connection.on('error', (err) => {
        console.error('❌ MongoDB error:', err);
      });

      return;
    } catch (error) {
      attempt++;
      console.error(`❌ MongoDB connection attempt ${attempt}/${maxRetries} failed:`, error.message);
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 3000));
      } else {
        console.error('💀 All MongoDB connection attempts failed. Exiting...');
        process.exit(1);
      }
    }
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('🔌 MongoDB connection closed (SIGINT).');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await mongoose.connection.close();
  console.log('🔌 MongoDB connection closed (SIGTERM).');
  process.exit(0);
});

export default connectDB;
