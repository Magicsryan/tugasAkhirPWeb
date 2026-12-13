const errorMiddleware = (err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;

  res.status(status).json({
    message: status === 500 ? 'Terjadi kesalahan di server' : err.message,
  });
};

module.exports = errorMiddleware;