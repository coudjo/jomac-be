import { Router } from 'express';
import { z } from 'zod';
import utils from '../utils.js';
import consumerSchema from '../schemas/consumers.js';

const customerRouter = Router();

customerRouter.get('/', async (req, res) => {
    const userId = req.id;
    if (userId !== 1)
        res.json({ message: 'You do not have permission to view all Customers '});
    
    const customers = await utils.readData('customers');
    res.json(customers);
});

customerRouter.get('/:id', async (req, res) => {
    const customerId = Number(req.params.id);
    const customers = await utils.readData('customers');
    const customer = customers.find(c => c.id === customerId);
    if(!customer) {
        return res.status(404).json({ error: `Customer with Id ${customerId} not found` });
    }
    res.json(customer);
});

customerRouter.get('/customer/search', async (req, res) => {
    const query = req.query.name;
    const customers = await utils.readData('customers');
    const results = customers.filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
    if (!results) return res.status(404).json({ error: 'No results found' });
    res.json(results);
});

customerRouter.post('/', async (req, res) => {
    const validation = validate(req.body);
    if(!validation.success)
        return res.status(400).json({ error: validation.error.message });

    const { name, email, phone } = validation.data;

    const customers = await utils.readData('customers');

    const isEmailMatch = customers.some(c => c.email === email);
    if(isEmailMatch)
        return res.status(409).json({ error: 'Email is Already taken' });

    const newCustomer = {
        id: utils.getNextId(customers),
        name: name,
        email: email,
        phone: phone
    }
    customers.push(newCustomer);
    await utils.saveData('customers', customers);
    res.status(201).json(newCustomer);
});

customerRouter.put('/:id', async (req, res) => {
    const { name, email, phone } = req.body;

    const customerId = Number(req.params.id);
    const customers = await utils.readData('customers');
    const customerInfo = customers.find(c => c.id === customerId);

    if(!customerInfo) return res.status(404).json({ error: 'Customer Not found' });
    const isEmailMatch = customers.some(c => c.email === email && c.id !== customerId);
    if(isEmailMatch)
        return res.status(409).json({ error: 'Email is Already taken' });

    if(email && !email.includes('@'))
        return res.status(400).json({ error: 'Please provide a valid email address' });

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

const validate = (data) => {
    const validatioRes = z.safeParse(consumerSchema, data);
    return validatioRes;
}

export default customerRouter;