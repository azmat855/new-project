import mongoose from 'mongoose';
const s=new mongoose.Schema({finding:{type:mongoose.Schema.Types.ObjectId,ref:'Finding',required:true,unique:true},asset:String,threat:String,vulnerability:String,likelihood:{type:Number,min:1,max:5,required:true},impact:{type:Number,min:1,max:5,required:true},score:Number,level:{type:String,enum:['Low','Medium','High','Critical']},description:String,recommendedAction:String},{timestamps:true});
export default mongoose.model('Risk',s);
