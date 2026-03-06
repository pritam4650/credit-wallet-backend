import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  name: String,
  created_at: {
    type: Date,
    default: Date.now
  }
});

const Client = mongoose.model("Client", clientSchema);

export default Client;