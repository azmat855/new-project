import mongoose from 'mongoose';
const answer=new mongoose.Schema({_id:false,questionId:String,category:String,question:String,policy:{type:mongoose.Schema.Types.ObjectId,ref:'Policy'},answer:{type:String,enum:['Yes','No','Not Applicable',null],default:null},comments:String,evidence:[{type:mongoose.Schema.Types.ObjectId,ref:'Evidence'}]},{_id:false});
const s=new mongoose.Schema({assessment:{type:mongoose.Schema.Types.ObjectId,ref:'Assessment',unique:true,required:true},answers:[answer]},{timestamps:true});
export default mongoose.model('Checklist',s);
