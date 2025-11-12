import cloudinary from '../config/cloudinary.js';
import { getReceiverSocketId, io } from '../config/socket.js';
import Message from '../models/message.model.js';
import User from '../models/user.model.js';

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



export const getChatPartners = async (req, res) => {
    try {
        const loggedInUser = req.user._id;

        // find all the messages of the logged in user
        const filterMessages = await Message.find({
            $or: [{ senderId: loggedInUser }, { receiverId: loggedInUser }]
        })

        // this is a array of the user ids removing the duplicate 
        const chatPartnerIds = [...new Set(filterMessages.map(mess =>
            // if sender is me i.e logged in user 
            mess.senderId.toString() === loggedInUser.toString()
                ? mess.receiverId.toString()
                : mess.senderId.toString()
        ))];

        const chatPartners = await User.find({ _id: { $in: chatPartnerIds } }).select("-password")

        res.status(200).json(chatPartners)

    } catch (error) {
        return res.status(500).json({ message: "error in the getChatPartners controller" })
    }
}