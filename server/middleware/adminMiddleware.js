const admin = (req, res, next) => {
  if (req.user && (req.user.id === 'admin_id_hardcoded' || req.user.role === 'admin')) {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an admin' });
  }
};

module.exports = { admin };
