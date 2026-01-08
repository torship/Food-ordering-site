import express from 'express';
import authMiddleWare from '../middleware/auth.js';
import { palceOrder, userOrders, varifyOrder } from '../controllers/orderController.js';

 

const orderRouter = express.Router();

orderRouter.post('/place',authMiddleWare,palceOrder)
orderRouter.post('/verify',varifyOrder)
orderRouter.post('/userorders',authMiddleWare,userOrders)

 
export default orderRouter;