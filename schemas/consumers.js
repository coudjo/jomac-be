import { z } from 'zod';

const consumerSchema = z.object({
    name: z.string().trim().min(1, 'Name is required'),
    email: z.email('Please provide a valid email address'),
    phone: z.string('Phone number is required').trim().min(10, 'Phone number must be at least 10 characters')
});

export default consumerSchema;