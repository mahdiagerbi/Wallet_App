import express from 'express';
import dotenv from 'dotenv';
import { initDB } from './config/db.js';
import ratelimiter from './middleware/ratelimiter.js';
import transactionsRoute from "./routes/transactionsRoute.js"
import job from './config/cron.js';

const app = express();
dotenv.config();
if (process.env.NODE_ENV==="production") job.start();

const PORT = process.env.PORT || 5001;
app.use(ratelimiter)
app.use(express.json());


// Root GET route
app.get('/api/health', (req, res) => {
    res.status(200).json({status: "ok"});
});

// Root POST route (probably unnecessary, but kept if needed)
app.post('/', (req, res) => {
    res.send("🚀 POST to root is working");
});

app.use("/api/transactions",transactionsRoute);
// Initialize DB and start server
initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
});
