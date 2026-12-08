import express from 'express';
import Setting from '../models/Setting.js';
import { protect, authorize } from '../middleware/auth.js';

const r = express.Router();
r.use(protect, authorize('admin'));

r.get('/', async (req, res) => {
  try {
    const settings = await Setting.find({}).lean();
    res.json({ success: true, data: Object.fromEntries(settings.map(item => [item.key, item.value])) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to load settings' });
  }
});

r.put('/', async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ success: false, message: 'Invalid settings payload' });
    }
    const allowed = ['emailNotifications', 'overdueRecommendationAlerts', 'twoFactorAuthentication'];
    const operations = allowed
      .filter(key => Object.prototype.hasOwnProperty.call(req.body, key))
      .map(key => ({ updateOne: { filter: { key }, update: { $set: { value: Boolean(req.body[key]) } }, upsert: true } }));
    if (operations.length) await Setting.bulkWrite(operations);
    const settings = await Setting.find({}).lean();
    res.json({ success: true, data: Object.fromEntries(settings.map(item => [item.key, item.value])) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to save settings' });
  }
});

export default r;
