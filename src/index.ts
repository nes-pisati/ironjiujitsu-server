import express from 'express'
import cors from 'cors';
import athleteRoutes from './routes/athlete_routes'
import subscriptionRoutes from './routes/subscription_routes'
import usersRoutes from './routes/users/users_routes'
import authUser from './middlewares/users/user_auth'
import { connectDB } from './db'
import dotenv from 'dotenv'
// import './cron/subscriptionReminder.cron';

dotenv.config();

const app = express();
const port = process.env.PORT || 3002;

const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:5173",
].filter(Boolean) as string[];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`CORS bloccato per origin: ${origin}`));
        }
    },
    credentials: true,
}));

app.use(express.json());

app.get('/health', (_, res) => {
    res.status(200).send('OK');
});

app.use('/athlete', authUser, athleteRoutes);
app.use('/subscription', authUser, subscriptionRoutes);
app.use('/user', usersRoutes);

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`🚀 Server attivo sulla porta ${port}`);
    });
});