import mongoose from "mongoose";

const ledgerSchema = new mongoose.Schema({
  client_id: mongoose.Schema.Types.ObjectId,
  type: String,
  amount: Number,
  balance_after: Number,
  created_at: {
    type: Date,
    default: Date.now
  }
});

const Ledger = mongoose.model("Ledger", ledgerSchema);

export default Ledger;