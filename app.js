import express, { response } from 'express';
import cookieParser from 'cookie-parser';
import customers from './routes/customers.js';
import purchases from './routes/purchases.js';
import auth from './routes/auth.js';
import requireAuth from './middlewares/requireAuth.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

app.use('/customers', requireAuth, customers);
app.use('/purchases', requireAuth, purchases);
app.use('/auth', auth);

app.get('/', (req, res) => {
    const maxValue = Math.max(2,5,8,1,0,4);
    console.log(maxValue);
    res.send('Hello. from the CRM API!');
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});