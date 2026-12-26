// sends errors back as json
const errorHandler = (error, req, res, next) => {
  let status = error.statusCode || 500;
  let message = error.message;

  // a mongoose rule was broken, or an id is not a real id
  if (error.name === 'ValidationError' || error.name === 'CastError') status = 400;

  // photo too big or too many photos
  if (error.name === 'MulterError') status = 400;

  // the email is already in the database
  if (error.code === 11000) {
    status = 409;
    message = 'Email already used';
  }

  // hide the details of unexpected errors from the user
  if (status === 500) {
    console.log(error);
    message = 'Something went wrong';
  }

  res.status(status).json({ message });
};

module.exports = errorHandler;