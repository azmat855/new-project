import express from 'express';
import Risk from '../models/Risk.js';
import Assessment from '../models/Assessment.js';
import { protect } from '../middleware/auth.js';

const r = express.Router();
r.use(protect);

r.get('/charts', async (req, res) => {
  try {
    const levels = ['Low', 'Medium', 'High', 'Critical'];
    const riskRows = await Risk.aggregate([
      { $match: { level: { $in: levels } } },
      { $group: { _id: '$level', count: { $sum: 1 } } }
    ]);

    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const monthlyRows = await Assessment.aggregate([
      { $match: { createdAt: { $gte: start } } },
      { $group: { _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    const riskMap = new Map(riskRows.map(row => [row._id, row.count]));
    const monthMap = new Map(monthlyRows.map(row => [`${row._id.year}-${row._id.month}`, row.count]));
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        key: `${date.getFullYear()}-${date.getMonth() + 1}`,
        label: date.toLocaleString('en-US', { month: 'short' }),
        count: monthMap.get(`${date.getFullYear()}-${date.getMonth() + 1}`) || 0
      });
    }

    res.json({
      success: true,
      data: {
        riskDistribution: levels.map(level => ({ level, count: riskMap.get(level) || 0 })),
        monthlyAssessmentActivity: months
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to load dashboard charts' });
  }
});

export default r;
