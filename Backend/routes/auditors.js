import express from 'express';import User from '../models/User.js';import {protect,authorize} from '../middleware/auth.js';
const r=express.Router();r.use(protect,authorize('admin'));
r.get('/',async(req,res)=>res.json({success:true,data:await User.find({role:'auditor'}).select('-password').populate('assignedOrganizations','name')}));
r.post('/',async(req,res)=>{try{const u=await User.create({...req.body,role:'auditor'});res.status(201).json({success:true,data:{...u.toObject(),password:undefined}});}catch(e){res.status(400).json({success:false,message:e.message})}});
r.put('/:id',async(req,res)=>{const body={...req.body};if(!body.password)delete body.password;const u=await User.findByIdAndUpdate(req.params.id,body,{new:true,runValidators:true}).select('-password');res.json({success:true,data:u});});
r.delete('/:id',async(req,res)=>{await User.findByIdAndDelete(req.params.id);res.json({success:true,message:'Auditor deleted'});});export default r;
