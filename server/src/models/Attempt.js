import mongoose from 'mongoose';
const attemptSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},quiz:{type:mongoose.Schema.Types.ObjectId,ref:'Quiz',required:true},answers:[{questionIndex:Number,selectedAnswer:String,isCorrect:Boolean}],score:{type:Number,required:true},total:{type:Number,required:true},percentage:{type:Number,required:true},timeTakenSeconds:{type:Number,default:0}},{timestamps:true});
export default mongoose.model('Attempt',attemptSchema);
