import dotenv from "dotenv"
import connectDB from "./src/config/db.js";
import app from "./src/app.js";

dotenv.config();

connectDB();

const PORT = process.env.port || 5000;

app.listen(PORT , ()=>{
    console.log(`Server running on ${PORT} port`)
});