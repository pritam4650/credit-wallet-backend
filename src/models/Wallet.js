import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
  client_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  balance: {
    type: Number,
    default: 0
  }
});

const Wallet =  mongoose.model("Wallet", walletSchema);

export default Wallet;