import express from 'express';
import { getAllContacts, getChatPartners, getMessagesByUserId, sendMessage } from '../controllers/message.controller.js';
import { protectedRoute } from '../middleware/auth.middleware.js';
import { arcjetProtection } from '../middleware/arcjet.middleware.js';

const messageRouter = express.Router();


// due this middleware all the routes will first be rate limited prove and also are authenticated
messageRouter.use(arcjetProtection, protectedRoute)

messageRouter.get("/contacts", getAllContacts);

messageRouter.get("/chats", getChatPartners);

messageRouter.get("/:id", getMessagesByUserId);

messageRouter.post("/send/:id", sendMessage);

export default messageRouter