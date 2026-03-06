import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  client_id: mongoose.Schema.Types.ObjectId,
  amount: Number,
  status: {
    type: String,
    default: "created"
  },
  fulfillment_id: String,
  created_at: {
    type: Date,
    default: Date.now
  }
});

const Order = mongoose.model("Order", orderSchema);

export default Order;