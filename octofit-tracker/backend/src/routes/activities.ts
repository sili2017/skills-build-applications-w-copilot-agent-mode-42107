import { Router } from 'express';

import ActivityModel from '../models/activity';

const activitiesRouter = Router();

activitiesRouter.get('/', async (_req, res) => {
  try {
    const items = await ActivityModel.find()
      .sort({ performedAt: -1 })
      .populate('user', 'name email teamName')
      .lean();

    res.status(200).json({
      resource: 'activities',
      count: items.length,
      items
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load activities',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default activitiesRouter;
