import { JWT_SECRET } from '../config/env.js'
import User from '../model/user.model.js'
import jwt from 'jsonwebtoken'
const authorize = async (req, res, next) => {
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) return res.status(401).json({ message: 'Unauthorized' });

        const decoded = jwt.verify(token, JWT_SECRET); 
            // decoded= {
                        // "userId": "abc123",
                        // "iat": 1718100000,  // issued at timestamp
                        // "exp": 1718103600   // (optional) expiry time
                    // }
            //To generate token --> jwt.sign(payload,secret) || To verify token --> jwt.verify(token,secret) 
        const user = await User.findById(decoded.userId);
        if (!user) return res.status(401).json({ message: 'Unauthorized' });

        req.user = user;

        next();

    } catch (error) {
        res.status(401).json({ message: 'Unauthorized', error: error.message })
    }
}

export default authorize