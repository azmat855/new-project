import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
const s=new mongoose.Schema({fullName:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},employeeId:String,department:String,phone:String,password:{type:String,required:true,select:false},role:{type:String,enum:['admin','auditor'],default:'auditor'},active:{type:Boolean,default:true},assignedOrganizations:[{type:mongoose.Schema.Types.ObjectId,ref:'Organization'}],resetPasswordToken:{type:String,select:false},resetPasswordExpire:{type:Date,select:false}},{timestamps:true});
s.pre('save',async function(next){if(this.isModified('password'))this.password=await bcrypt.hash(this.password,12);next();});
s.methods.comparePassword=function(p){return bcrypt.compare(p,this.password)};
export default mongoose.model('User',s);
