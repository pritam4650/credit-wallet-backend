import express from 'express';
import adminRoutes from './routes/adminRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import walletRoutes from './routes/walletRoutes.js'
import clientRoutes from './routes/clientRoutes.js'

const app = express();
app.use(express.json());

app.use("/client", clientRoutes);
app.use("/admin", adminRoutes);
app.use("/orders", orderRoutes);
app.use("/wallet", walletRoutes);


app.listen(3000, () => {
 console.log("Server running on port 3000");
});

export default app;