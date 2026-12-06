import { z } from 'zod';
import HttpErrorHandler from '../HttpErrorhandler.js';

const validate = (schema) => {
    return (req, res, next) => {
        const data = req.body;
        const validatioRes = z.safeParse(schema, data);
        if (!validatioRes.success) {
            throw new HttpErrorHandler(400, validatioRes.error.issues.map(issue => issue.message).join(', '));
        }
        req.body = validatioRes.data;
        next();
    }
};

export default validate;