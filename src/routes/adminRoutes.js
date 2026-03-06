
import express from 'express';
const router = express.Router();
import { creditWallet,debitWallet } from '../controllers/adminController.js';

router.post("/wallet/credit", creditWallet);
router.post("/wallet/debit", debitWallet);

export default router;