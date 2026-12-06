import 'dotenv/config';import express from 'express';import mongoose from 'mongoose';import cors from 'cors';import rateLimit from 'express-rate-limit';import authRoutes from './routes/auth.js';import quizRoutes from './routes/quizzes.js';

function validateEnvironment() {
  const requiredVariables = [
    'JWT_SECRET',
    'MONGODB_URI',
  ];

  const missingVariables = requiredVariables.filter(
    (variable) => !process.env[variable]
  );

  if (missingVariables.length > 0) {
    console.error(
      `Missing environment variables: ${missingVariables.join(', ')}`
    );
    process.exit(1);
  }

  if (process.env.JWT_SECRET.length < 32) {
    console.error(
      'JWT_SECRET must contain at least 32 characters.'
    );
    process.exit(1);
  }
}

validateEnvironment();

const app=express();app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));app.use(express.json({limit:'1mb'}));app.use('/api',rateLimit({windowMs:15*60*1000,max:150}));app.get('/api/health',(req,res)=>res.json({status:'ok',service:'quiz-api'}));app.use('/api/auth',authRoutes);app.use('/api/quizzes',quizRoutes);app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:process.env.NODE_ENV==='production'?'Server error':err.message||'Server error'});});
const port=process.env.PORT||5000;mongoose.connect(process.env.MONGODB_URI).then(()=>app.listen(port,()=>console.log(`Quiz API running on ${port}`))).catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1);});
