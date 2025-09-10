import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import holdingRoute from './routes/holding.route.js';

dotenv.config();
const app = express();

const connectDatabase = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/smallcase-db');
        console.log("db connected");
    } catch (error) {
        console.error("Error coneecting db")
    }
}
connectDatabase()

app.use(express.json())

app.use('/holdings', holdingRoute);



app.listen(3000, () => 
    console.log("Server running")
)