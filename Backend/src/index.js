import express from 'express';
import dotenv from 'dotenv'
import authRouter from './routes/auth.routes.js';
import connectDb from './config/db.js';
import cookieParser from 'cookie-parser';
import messageRouter from './routes/message.route.js';
import geminiRouter from './routes/gemini.route.js';
import cors from 'cors'
import { app, server } from './config/socket.js';

dotenv.config();

const port = process.env.PORT


app.use(express.json({ limit: '10mb' })) // increase the limit
app.use(express.urlencoded({ limit: '10mb', extended: true }))
app.use(cookieParser())
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}))

app.use("/api/auth",authRouter)
app.use("/api/message",messageRouter);
app.use("/api/gemini", geminiRouter);


connectDb().then(() => {
    server.listen(port, () => {
        console.log(`server is running on port ${port}`)
    })
})
