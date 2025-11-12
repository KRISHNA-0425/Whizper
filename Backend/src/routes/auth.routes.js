import express from 'express';
import { logOut, signIn, signUp, updateProfile } from '../controllers/auth.controller.js';
import { protectedRoute } from '../middleware/auth.middleware.js';
import { arcjetProtection } from '../middleware/arcjet.middleware.js';

const authRouter = express.Router();

authRouter.post("/signup", arcjetProtection, signUp);
authRouter.post("/signin", arcjetProtection, signIn);
authRouter.post("/logout", arcjetProtection, logOut);

authRouter.put("/update-profile", protectedRoute, updateProfile)

authRouter.get("/check", protectedRoute, (req, res) => res.status(200).json(req.user))

export default authRouter 