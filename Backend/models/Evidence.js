import mongoose from 'mongoose';
const s=new mongoose.Schema({title:{type:String,required:true},assessment:{type:mongoose.Schema.Types.ObjectId,ref:'Assessment'},finding:{type:mongoose.Schema.Types.ObjectId,ref:'Finding'},fileName:String,originalName:String,fileType:String,fileSize:Number,storedPath:String,uploadedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'}},{timestamps:true});
export default mongoose.model('Evidence',s);
