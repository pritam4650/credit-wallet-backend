import Wallet from "../models/Wallet.js";
import Ledger from "../models/Ledger.js";

export const creditWallet = async (req, res) => {

  try {

    const { client_id, amount } = req.body;

    const wallet = await Wallet.findOneAndUpdate(
      { client_id },
      { $inc: { balance: amount } },
      { new: true, upsert: true }
    );

    await Ledger.create({
      client_id,
      type: "credit",
      amount,
      balance_after: wallet.balance
    });

    res.json({
      message: "Wallet credited",
      balance: wallet.balance
    });
  }
  catch (error) {
    res.status(500).json({ message: error.message })
  }


};

export const debitWallet = async (req, res) => {

  try {
    const { client_id, amount } = req.body;

    const wallet = await Wallet.findOne({ client_id });

    if (!wallet || wallet.balance < amount) {
      return res.status(400).json({
        message: "Insufficient balance"
      });
    }

    wallet.balance -= amount;
    await wallet.save();

    await Ledger.create({
      client_id,
      type: "debit",
      amount,
      balance_after: wallet.balance
    });

    res.json({
      message: "Wallet debited",
      balance: wallet.balance
    });
  }
  catch (error) {
    res.status(500).json({ message: error.message })
  }


};
