// only lets certain roles through, use after protect
// example: requireRole('landlord', 'admin')
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'You are not allowed to do this' });
    }
    next();
  };
};

module.exports = requireRole;
