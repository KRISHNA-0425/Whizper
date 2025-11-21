import cloudinary from '../config/cloudinary.js';
import { getReceiverSocketId, io } from '../config/socket.js';
import Message from '../models/message.model.js';
import User from '../models/user.model.js';
import { getChatSummary } from '../../gemini.js';

export const getAllContacts = async (req, res) => {
    try {
        const loggedInUser = req.user._id;
        const filteredUser = await User.find({ _id: { $ne: loggedInUser } }).select("-password")
        res.status(200).json({ message: "Contacts fetched successfully", filteredUser })
    } catch (error) {
        console.log("error in getAllContact controller")
        return res.status(500).json({ message: "internal server error in the getAllContactController" })
    }
}

export const getChatPartners = async (req, res) => {
    try {
        const loggedInUser = req.user._id;

        // Find all messages involving the logged-in user
        const messages = await Message.find({
            $or: [
                { senderId: loggedInUser },
                { receiverId: loggedInUser }
            ]
        });

        // Get unique chat partner IDs
        const chatPartnerIds = [...new Set(
            messages.map(message =>
                message.senderId.toString() === loggedInUser.toString()
                    ? message.receiverId.toString()
                    : message.senderId.toString()
            )
        )];

        // Fetch user details for chat partners
        const chatPartners = await User.find({ _id: { $in: chatPartnerIds } }).select("-password");

        res.status(200).json({ message: "Chat partners fetched successfully", chatPartners });
    } catch (error) {
        console.log("error in getChatPartners controller", error);
        return res.status(500).json({ message: "internal server error in the getChatPartners" });
    }
};

export const getMessagesByUserId = async (req, res) => {
    try {
        const myId = req.user._id;
        const { id: userToChatId } = req.params


        // Finding all the Id between me and users
        const message = await Message.find({
            $or: [
                {
                    senderId: myId,
                    receiverId: userToChatId
                },
                {
                    senderId: userToChatId,
                    receiverId: myId
                }
            ]
        })
        res.status(200).json(message)
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" })
    }
}

export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const { id: receiverId } = req.params;
        const senderId = req.user._id;

        let imageUrl = null;
        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image, { folder: "chat_images" });
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = await Message.create({
            senderId,
            receiverId, 
            text,
            image: imageUrl
        });

        const receiverSocketId = getReceiverSocketId(receiverId)
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage)
        }

        res.status(200).json(newMessage);
    } catch (error) {
        console.error("sendMessage error:", error);
        res.status(500).json({ message: "Internal Server Error in sendMessage" });
    }
}

export const summarizeChat = async (req, res) => {
    try {
        const myId = req.user._id;
        const { id: userToChatId } = req.params;

        // 1. Fetch chat history
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId },
                { senderId: userToChatId, receiverId: myId }
            ]
        }).sort({ createdAt: 1 }); // Sort by creation time to maintain order

        if (messages.length === 0) {
            return res.status(200).json({ summary: "There are no messages in this chat to summarize." });
        }

        // 2. Format messages for Gemini
        const chatHistory = messages.map(msg => {
            const role = msg.senderId.toString() === myId.toString() ? 'user' : 'model';
            const text = msg.text || (msg.image ? "[Image]" : ""); // Represent image as [Image]
            return { role, parts: [{ text }] };
        });

        // 3. Get summary from Gemini
        const summary = await getChatSummary(chatHistory);

        // 4. Send response
        res.status(200).json({ summary });

    } catch (error) {
        console.error("Error in summarizeChat controller:", error);
        return res.status(500).json({ message: "Internal server error in summarizeChat" });
    }
};