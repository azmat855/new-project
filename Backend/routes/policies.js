import express from 'express';import Policy from '../models/Policy.js';import {protect,authorize} from '../middleware/auth.js';
const r=express.Router();r.use(protect);
r.get('/',async(req,res)=>{const q={};if(req.query.category)q.category=req.query.category;if(req.query.search)q.name=new RegExp(req.query.search,'i');res.json({success:true,data:await Policy.find(q).sort('policyId')});});
r.post('/',authorize('admin'),async(req,res)=>res.status(201).json({success:true,data:await Policy.create(req.body)}));
r.put('/:id',authorize('admin'),async(req,res)=>res.json({success:true,data:await Policy.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})}));
r.delete('/:id',authorize('admin'),async(req,res)=>{await Policy.findByIdAndDelete(req.params.id);res.json({success:true,message:'Policy deleted'});});export default r;
