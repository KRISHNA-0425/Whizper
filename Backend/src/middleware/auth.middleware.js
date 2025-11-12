import jwt from 'jsonwebtoken';
import dotenv from 'dotenv'
import User from '../models/user.model.js';
dotenv.config()
export const protectedRoute = async (req, res, next) => {
    try {
        const token = req.cookies.jwt
        if (!token) {
            return res.status(401).json({ message: "Unauthorized access" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (!decoded) {
            return res.status(401).json({ message: "Unauthorized access" });
        }
        const user = await User.findById(decoded.userId).select("-password")
        if (!user) {
            return res.status(401).json({ message: "Unauthorized access" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(500).json({ message: "internal server error in protected route middleware" });
    }
}