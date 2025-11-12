import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config();
const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to the database")
    } catch (error) {
        console.log("unable to connect to tha database")
    }
}

export default connectDb
