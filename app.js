import express, { response } from 'express';
import cookieParser from 'cookie-parser';
import customers from './routes/customers.js';
import purchases from './routes/purchases.js';
import auth from './routes/auth.js';
import requireAuth from './middlewares/requireAuth.js';

import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/customers', requireAuth, customers);
app.use('/purchases', requireAuth, purchases);
app.use('/auth', auth);

app.get('/', (req, res) => {
    console.log('JWT Secret:', process.env.JWT_SECRET);
    res.send('Hello. from the CRM API!');
});

app.use((err, req, res, next) => {
    const statusCode = err.status || 500;
    
    if (statusCode >= 500) {
        console.error(err.stack);
        res.status(500).json({ error: 'Internal Server Error' });
    } else {
        res.status(statusCode).json({ error: err.message });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running at http://localhost:${process.env.PORT}`);
});