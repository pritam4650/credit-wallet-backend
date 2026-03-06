import express, { Router } from 'express';
const router = express.Router();
import { createOrder, getOrder } from '../controllers/orderController.js';

router.post("/", createOrder);
router.get("/:id", getOrder);

export default router;