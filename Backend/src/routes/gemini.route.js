import express from 'express';
import { generateResponse } from '../controllers/gemini.controller.js';
import { protectedRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/generate', protectedRoute, generateResponse);

export default router;
