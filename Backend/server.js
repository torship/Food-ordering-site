import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import cartRouter from './routes/cartRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import 'dotenv/config'


//App config
const app = express();
const PORT = 4000;

//Middlewares
app.use(express.json());
app.use(cors());
// Ensure Authorization header is accepted in CORS preflight requests
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Headers', 'Authorization, Origin, X-Requested-With, Content-Type, Accept');
    next();
});

//DB connection
connectDB();

//API Endpoints
app.use('/api/food', foodRouter);
app.use('/images', express.static('uploads'));
app.use('/api/user', userRouter);
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)



const start=()=> {
app.get('/', (req, res) => {
    res.json('server connected');
});

try {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log("Server connected");
    });
} catch (err) {
    console.log(err);
}

}
 
start();