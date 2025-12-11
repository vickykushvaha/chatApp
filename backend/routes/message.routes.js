
import express, { Router } from 'express'
import { getAllMessages, sendMessage } from '../controllers/message.controllers.js';
import { isRegister } from '../middlewares/isAuth.middlewares.js';


const router=Router();

router.post('/send/:receiverId',isRegister,sendMessage);
router.get('/get_all_messages/:otherParticipandId',isRegister,getAllMessages)

 
export default router;