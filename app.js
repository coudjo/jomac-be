import express, { response } from 'express';
import customers from './routes/customers.js';
import purchases from './routes/purchases.js';
import auth from './routes/auth.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/customers', customers);
app.use('/purchases', purchases);
app.use('/auth', auth);

app.get('/', (req, res) => {
    const maxValue = Math.max(2,5,8,1,0,4);
    console.log(maxValue);
    res.send('Hello. from the CRM API!');
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});