import service from '../services/customers.js';

const list = async (req, res) => {
    const userId = req.id;
    const customers = await service.listCustomers(userId);
    res.json(customers);
}

const getCustomerById = async (req, res) => {
    const customerId = Number(req.params.id);
    const customer = await service.getCustomerById(customerId);
    res.json(customer);
}

const createCustomer = async (req, res) => {
  const newCustomer = await service.createCustomer(req.body);
  res.status(201).json(newCustomer);
}

export default {
    list,
    getCustomerById,
    createCustomer
};