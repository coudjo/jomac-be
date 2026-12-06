import jwt from 'jsonwebtoken';

const requireAuth = (req, res, next) => {
    const token = req.cookies?.token;

    if (!token)
        res.status(401).json({ message: 'Please Log in first' });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.id = Number(payload.sub);
    } catch (error) {
        console.log(error.message);
        res.status(401).json({ message: error.message });
    }

    next();
};

export default requireAuth;