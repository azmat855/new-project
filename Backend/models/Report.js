import mongoose from 'mongoose';
const s=new mongoose.Schema({reportId:{type:String,unique:true,required:true},assessment:{type:mongoose.Schema.Types.ObjectId,ref:'Assessment',required:true},organization:{type:mongoose.Schema.Types.ObjectId,ref:'Organization',required:true},generatedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'},title:String,objectives:String,scope:String,conclusion:String,pdfPath:String,status:{type:String,enum:['Draft','Generated','Final'],default:'Generated'}},{timestamps:true});
export default mongoose.model('Report',s);
