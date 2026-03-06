import axios from "axios";
import Wallet from "../models/Wallet.js";
import Order from "../models/Order.js";

export const createOrder = async (req, res) => {

  try {
    const client_id = req.headers["client-id"];
    const { amount } = req.body;

    const wallet = await Wallet.findOne({ client_id });

    if (!wallet || wallet.balance < amount) {
      return res.status(400).json({
        message: "Insufficient wallet balance"
      });
    }

    wallet.balance -= amount;
    await wallet.save();

    const order = await Order.create({
      client_id,
      amount
    });

    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      {
        userId: client_id,
        title: order._id
      }
    );

    order.fulfillment_id = response.data.id;
    await order.save();

    res.status(201).json({ message: "order created successfully", order });
  }
  catch (error) {
    res.status(500).json({ message: error.message })
  }


};

export const getOrder = async (req, res) => {
  try {
    const client_id = req.headers["client-id"];
    const order_id = req.params.id;

    const order = await Order.findOne({
      _id: order_id,
      client_id
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

    res.json(order);
  }
  catch (error) {
    res.status(500).json({ message: error.message })
  }
};



