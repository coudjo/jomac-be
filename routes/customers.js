import { Router } from 'express';
import utils from '../utils.js';
import HttpErrorHandler from '../HttpErrorhandler.js';
import controller from '../controllers/customers.js';
import validate from '../middlewares/validate.js';
import consumerSchema from '../schemas/consumers.js';

const customerRouter = Router();

customerRouter.get('/', controller.list);
customerRouter.get('/:id', controller.getCustomerById);
customerRouter.post('/', validate(consumerSchema), controller.createCustomer);

customerRouter.get('/customer/search', async (req, res) => {
    const query = req.query.name;
    const customers = await utils.readData('customers');
    const results = customers.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
    if (!results) throw new HttpErrorHandler(404, 'No results found');
    res.json(results);
});
customerRouter.put('/:id', async (req, res) => {
    const { name, email, phone } = req.body;

    const customerId = Number(req.params.id);
    const customers = await utils.readData('customers');
    const customerInfo = customers.find(c => c.id === customerId);

    if(!customerInfo) throw new HttpErrorHandler(404, 'Customer Not found');
    const isEmailMatch = customers.some(c => c.email === email && c.id !== customerId);
    if(isEmailMatch)
        throw new HttpErrorHandler(409, 'Email is Already taken');

    if(email && !email.includes('@'))
        throw new HttpErrorHandler(400, 'Please provide a valid email address');

    customerInfo.email = email;
    if(name) customerInfo.name = name;
    if(phone) customerInfo.phone = phone;
    utils.saveData(customers);

    res.json(customerInfo);

});

customerRouter.delete('/:id', async (req, res) => {
    const customerId = Number(req.params.id);
    const customers = await utils.readData('customers');
    const customerInfo = customers.find(c => c.id === customerId);
    if(!customerInfo) return res.status(404).json({ error: 'Customer Not found' });
    const index = customers.findIndex(c => c.id === customerId);
    const deleted = customers.splice(index, 1);
    res.json({ message: 'Customer Deleted Successfully!', customer: deleted });
});


export default customerRouter;