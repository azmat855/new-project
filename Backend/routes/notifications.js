import express from 'express';import Notification from '../models/Notification.js';import {protect} from '../middleware/auth.js';const r=express.Router();r.use(protect);
r.get('/',async(req,res)=>res.json({success:true,data:await Notification.find({recipient:req.user._id}).sort('-createdAt').limit(50)}));
r.patch('/:id/read',async(req,res)=>res.json({success:true,data:await Notification.findOneAndUpdate({_id:req.params.id,recipient:req.user._id},{read:true},{new:true})}));export default r;
