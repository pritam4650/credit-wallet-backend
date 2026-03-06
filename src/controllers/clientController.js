import Client from "../models/Client.js";

export const createClient = async (req, res) => {
    try {
        const { name } = req.body;
        const client = Client.create({ name })

        res.status(201).json({ "message": "Client created successfully" })

    } catch (error) {
        console.error(error.message);
        res(500).json({ "message": error.message })
    }
}