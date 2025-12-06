import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
    const token = req.headers.token;

    if (!token) {
        return res.status(401).json({ success: false, message: 'Not Authorized! Login Again' });
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.body.userId = decodedToken.id; // Attach decoded userId
        next();
    } catch (error) {
        console.error(error.message);
        return res.status(401).json({ success: false, message: 'Invalid Token' });
    }
};

export default authUser
