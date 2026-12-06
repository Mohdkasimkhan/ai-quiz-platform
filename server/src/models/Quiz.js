import mongoose from 'mongoose';
const questionSchema = new mongoose.Schema({question:{type:String,required:true},options:{type:[String],validate:v=>v.length===4},correctAnswer:{type:String,required:true},explanation:{type:String,default:''}},{_id:false});
const quizSchema = new mongoose.Schema({title:{type:String,required:true,trim:true},description:{type:String,default:''},category:{type:String,default:'General'},difficulty:{type:String,enum:['Easy','Medium','Hard'],default:'Medium'},questions:{type:[questionSchema],validate:v=>v.length>0},createdBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},isPublic:{type:Boolean,default:true},source:{type:String,enum:['manual','ai'],default:'manual'}},{timestamps:true});
export default mongoose.model('Quiz',quizSchema);
