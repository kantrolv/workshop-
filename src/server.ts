import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

import workoutRoutes from './routes/workout.routes';

// Routes
app.use('/api/v1/workouts', workoutRoutes);

app.get('/', (req, res) => {
    res.send('FitWithMe Backend is Running!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
