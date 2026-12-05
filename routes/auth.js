import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import utils from '../utils.js';

const router = Router();

router.post('/signup', async (req, res) => {
    const { username, password } = req.body || {};

    if (!username || !password)
        res.status(400).json({ error: 'Please provide all required fields' });

    const users = await utils.readData('users');
    const hashedPwd = await bcrypt.hash(password, 12);
    const user = {
        id: utils.getNextId(users),
        username,
        password: hashedPwd
    };
    users.push(user);
    await utils.saveData('users', users);
    res.status(201).json({ message: 'Account Created successfully!' });
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body || {};

    if (!username || !password)
        res.status(400).json({ error: 'Please provide all required fields' });
    
    const users = await utils.readData('users');
    const user = users.find(u => u.username === username);
    if (!user)
        return res.status(404).json({ error: 'Invalid username or password' });

    const passMatch = await bcrypt.compare(password, user.password);
    if (!passMatch)
        return res.status(404).json({ error: 'Invalid username or password' });

    const token = jwt.sign({ sub: user.id, exp: Math.floor(Date.now() / 1000) + (60 * 60) }, '54497f1a-9700-4046-b44b-8c524c582fca');
    res.cookie('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        maxAge: 15 * 60 * 1000
    });
    return res.json({ message: 'Login Successful!' });
});

export default router;