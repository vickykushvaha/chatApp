import express, { Router } from 'express';
import { userProfile, login, logout, register, allUser } from '../controllers/user.controllers.js';
import { isRegister } from '../middlewares/isAuth.middlewares.js';



const router=Router();

router.post('/register',register);
router.post('/login',login);
router.get('/user_profile',isRegister ,userProfile);
router.post('/logout',isRegister,logout);
router.get('/all_user',isRegister,allUser)


export default router;