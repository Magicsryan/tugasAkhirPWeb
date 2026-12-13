const roleMiddleware = (...rolesBoleh) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Belum login' });
  }

  if (!rolesBoleh.includes(req.user.role)) {
    return res.status(403).json({ message: 'Kamu tidak punya akses' });
  }

  next();
};

module.exports = roleMiddleware;