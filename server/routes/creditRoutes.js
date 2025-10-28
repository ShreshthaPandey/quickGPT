import express from 'express';
import { getPlans, purchasePlan } from '../controller/creditController.js';
import { protect } from '../middlewares/auth.js';  

const creditRouter = express.Router();

creditRouter.get('/plan', getPlans);           // <-- fixed typo
creditRouter.post('/purchase', protect, purchasePlan);

export default creditRouter;
