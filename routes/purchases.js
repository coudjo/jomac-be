import { Router } from 'express';
import utils from '../utils.js';

const router = Router();

router.get('/', async (req, res) => {
    const purchases = await utils.readData('purchases');
    res.json(purchases);
});

router.get('/customer/:id', async (req, res) => {
    const custId = Number(req.params.id);
    const purchases = await utils.readData('purchases');
    const purchase = purchases.filter(p => p.customerId === custId);

    if(!purchase)
        return res.status(404).json({ error: 'No purchases found for this Customer' });

    res.json(purchase);
});

router.post('/', async (req, res) => {
    const { customerId, product, quantity, price } = req.body || {};

    if(!customerId || !product)
        return res.status(400).json({ error: 'Customer Id and Product are required' });
    if(!isFinite(quantity) || !quantity > 0 || !price > 0)
        return res.status(400).json({ error: 'Quantity must be a positive number and Price must be greater than 0' });

    const customers = await utils.readData('customers');
    const customer = customers.find(c => c.id === Number(customerId));
    if(!customer)
        return res.status(404).json({ error: 'Customer not found. Cannot Continue' });

    const purchases = await utils.readData('purchases');
    const newPurchase = {
        id: utils.getNextId(purchases),
        customerId,
        product,
        quantity,
        price,
        total: quantity * price,
        date: new Date().toISOString()
    };
    purchases.push(newPurchase);
    await utils.saveData('purchases', purchases);
    res.status(201).json(newPurchase);
});

export default router;