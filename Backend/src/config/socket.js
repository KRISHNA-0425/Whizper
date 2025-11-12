import { Server } from 'socket.io'
import http from 'http'
import express from 'express'
import dotenv from 'dotenv'
import { socketAuthMiddleware } from '../middleware/socket.auth.middleware.js'
dotenv.config()

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: [process.env.CLIENT_URL],
        credentials: true
    },
})

io.use(socketAuthMiddleware)

export const getReceiverSocketId = (userId)=>{
    return userSocketMap[userId]
} 

// for storing online users
const userSocketMap = {} // {userId:SocketId}

io.on("connection", (socket) => {
    console.log("User Connected", socket.user.fullName)

    const userId = socket.userId
    userSocketMap[userId] = socket.id

    io.emit("getOnlineUser", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log("A user disconnected", socket.user.fullName)
        delete userSocketMap[userId]

        io.emit("getOnlineUser", Object.keys(userSocketMap));
    })

})


export { io, app, server }