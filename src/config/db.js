import mongoose from "mongoose";

const connectDB = async () =>{
try{

    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected Successfully")
    console.log(`HOST:${conn.connection.host} `)    

} catch (error) {
     console.error("Mongodb connection failed");
    console.error(error.message);
    process.exit(1);    

}
}

export default connectDB;