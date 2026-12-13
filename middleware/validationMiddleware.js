const validationMiddleware = (fieldWajib) => (req, res, next) => {
  const kosong = fieldWajib.filter((field) => {
    const nilai = req.body?.[field];
    return nilai === undefined || nilai === null || String(nilai).trim() === '';
  });

  if (kosong.length > 0) {
    return res.status(400).json({ message: `Field wajib diisi: ${kosong.join(', ')}` });
  }

  next();
};

module.exports = validationMiddleware;