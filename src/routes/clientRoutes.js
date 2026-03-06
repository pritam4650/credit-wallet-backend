
import express from 'express';
const router = express.Router();
import { createClient } from '../controllers/clientController.js';

router.post("/create-client", createClient);

export default router;