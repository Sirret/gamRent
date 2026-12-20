// checks the jwt token and sets req.user
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  const header = req.headers.authorization || '';

  // token comes as "Bearer <token>"
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Please log in' });
  }

  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User no longer exists' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token please log in again' });
  }
};

module.exports = protect;
