import jwt from 'jsonwebtoken'
import User from '../models/user.model.js';
import dotenv from 'dotenv';
dotenv.config();

export const socketAuthMiddleware = async (socket, next) =>{
    try {
        // finding the token
        const token = socket.handshake.headers.cookie?.split('; ').find((row) => row.startsWith("jwt=")).split("=")[1];

        if (!token) {
            console.log("Socket connection rejected")
        }
        // verify the token 
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            console.log("Socket connection rejected")
        }

        // finding the user form db
        const user = await User.findById(decoded.userId).select("-password")
        if (!user) {
            console.log("Socket connection rejected")
        }
        socket.user = user;
        socket.userId = user._id.toString()
        next();
        console.log("Socket authenticated for this user")

    } catch (error) {
        console.log("Error in the socketAuthMiddleWare ");
    }
}
