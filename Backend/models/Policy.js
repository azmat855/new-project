import mongoose from 'mongoose';
const s=new mongoose.Schema({policyId:{type:String,required:true,unique:true},name:{type:String,required:true},category:String,description:String,requirements:[String],riskLevel:{type:String,enum:['Low','Medium','High','Critical'],default:'Medium'},status:{type:String,enum:['Active','Inactive'],default:'Active'}},{timestamps:true});
export default mongoose.model('Policy',s);
