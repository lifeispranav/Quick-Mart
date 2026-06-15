import mongoose from 'mongoose';
import 'dotenv/config';
import Order from '../src/models/Order.js';

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  try {
    const order = new Order({
      userId: new mongoose.Types.ObjectId(),
      items: [{
        productId: new mongoose.Types.ObjectId(),
        name: "Test",
        price: 100,
        qty: 1
      }],
      totalAmount: 100
    });
    await order.validate();
    console.log("Validation passed!");
  } catch (err) {
    console.error(err);
  }
  process.exit(0);
});
