
import express, { Router } from 'express';
const router = express.Router();
import { getBalance } from '../controllers/walletController.js';

router.get("/balance", getBalance);

export default router;