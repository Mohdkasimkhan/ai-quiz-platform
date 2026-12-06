import rateLimit from 'express-rate-limit'; import {Router} from 'express';import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import {body,validationResult} from 'express-validator';import User from '../models/User.js';import auth from '../middleware/auth.js';
const router=Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    message: 'Too many login attempts. Please try again after 15 minutes.',
  },
});

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    message: 'Too many registration attempts. Please try again after an hour.',
  },
});
const validate=(req,res,next)=>{const errors=validationResult(req);if(!errors.isEmpty())return res.status(400).json({message:errors.array()[0].msg});next();};const tokenFor=user=>jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
router.post('/register',registerLimiter,[body('name').trim().isLength({min:2,max:60}),body('email').isEmail().normalizeEmail(),body('password').isLength({min:8})],validate,async(req,res,next)=>{try{const {name,email,password}=req.body;if(await User.findOne({email}))return res.status(409).json({message:'Email already registered'});const hash=await bcrypt.hash(password,12);const user=await User.create({name,email,password:hash});res.status(201).json({token:tokenFor(user),user:{id:user.id,name:user.name,email:user.email}});}catch(e){next(e);}});
router.post('/login',loginLimiter,[body('email').isEmail().normalizeEmail(),body('password').notEmpty()],validate,async(req,res,next)=>{try{const user=await User.findOne({email:req.body.email}).select('+password');if(!user||!(await bcrypt.compare(req.body.password,user.password)))return res.status(401).json({message:'Invalid email or password'});res.json({token:tokenFor(user),user:{id:user.id,name:user.name,email:user.email}});}catch(e){next(e);}});
router.get('/me',auth,(req,res)=>res.json({user:{id:req.user.id,name:req.user.name,email:req.user.email}}));export default router;
