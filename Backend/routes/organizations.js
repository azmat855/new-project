import express from 'express';import Organization from '../models/Organization.js';import {protect,authorize} from '../middleware/auth.js';
const r=express.Router();r.use(protect);
r.get('/',async(req,res)=>{const q=req.query.search?{name:new RegExp(req.query.search,'i')}:{};res.json({success:true,data:await Organization.find(q).sort('-createdAt')});});
r.get('/:id',async(req,res)=>res.json({success:true,data:await Organization.findById(req.params.id)}));
r.post('/',authorize('admin'),async(req,res)=>res.status(201).json({success:true,data:await Organization.create(req.body)}));
r.put('/:id',authorize('admin'),async(req,res)=>res.json({success:true,data:await Organization.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})}));
r.delete('/:id',authorize('admin'),async(req,res)=>{await Organization.findByIdAndDelete(req.params.id);res.json({success:true,message:'Organization deleted'});});export default r;
