import utils from '../utils.js';

const listCustomers = async (userId) => {
    if (userId !== 1)
        throw new HttpErrorHandler(403, 'You do not have permission to view all Customers');    
    const customers = await utils.readData('customers');
    return customers;
}

const getCustomerById = async (customerId) => {
    const customers = await utils.readData('customers');
    const customer = customers.find(c => c.id === customerId);
    if(!customer) {
        throw new HttpErrorHandler(404, `Customer with Id ${customerId} not found`);
    }
    return customer;
};

const createCustomer = async (data) => {
    const { name, email, phone } = data;
    const customers = await utils.readData('customers');

    const isEmailMatch = customers.some(c => c.email === email);
    if(isEmailMatch)
        throw new HttpErrorHandler(409, 'Email is Already taken');

    const newCustomer = {
        id: utils.getNextId(customers),
        name: name,
        email: email,
        phone: phone
    }
    customers.push(newCustomer);
    await utils.saveData('customers', customers);
    return newCustomer;
};

export default {
    listCustomers,
    getCustomerById,
    createCustomer
};