export const notFound = (req, res, next) => {
  const error = new Error(`მარშრუტი ვერ მოიძებნა - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'სერვერის შიდა შეცდომა';

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'არასწორი ID ფორმატი';
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'ამ ელ-ფოსტით მომხმარებელი უკვე რეგისტრირებულია';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
