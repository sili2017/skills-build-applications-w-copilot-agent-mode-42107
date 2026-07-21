import { Router } from 'express';

import UserModel from '../models/user';

const usersRouter = Router();

usersRouter.get('/', async (_req, res) => {
  try {
    const items = await UserModel.find().sort({ totalPoints: -1 }).lean();

    res.status(200).json({
      resource: 'users',
      count: items.length,
      items
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load users',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default usersRouter;
