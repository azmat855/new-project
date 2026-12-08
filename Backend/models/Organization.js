import mongoose from 'mongoose';
const s=new mongoose.Schema({name:{type:String,required:true,trim:true},type:String,department:String,totalEmployees:Number,totalComputers:Number,totalServers:Number,contactPerson:String,contactEmail:String,phone:String,address:String,description:String,status:{type:String,enum:['Active','Inactive'],default:'Active'}},{timestamps:true});
s.index({name:'text',contactEmail:'text'});export default mongoose.model('Organization',s);
