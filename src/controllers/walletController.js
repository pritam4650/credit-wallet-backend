import Wallet from "../models/Wallet.js";

export const getBalance = async (req, res) => {

  try {
    const client_id = req.headers["client-id"];

    const wallet = await Wallet.findOne({ client_id });

    res.json({
      balance: wallet ? wallet.balance : 0
    });
  }
  catch (error) {
    res.status(500).json({ message: error.message })
  }


};