const logger = require("../utils/logger");
const { ValidationError } = require("sequelize");

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const error404 = (req, res, next) => {
  return res.status(404).json({ msg: "Not found", isSuccess: false });
};

const errorHandler = (err, req, res, next) => {
  logger.error("Error: " + JSON.stringify(err));
  logger.error("Received error stack: " + err.stack);

  if (err instanceof ValidationError) {
    if (err.errors[0].type === "unique violation") {
      const value = err.errors[0].value;
      return res.status(200).json({
        msg: `The "${value}" is already taken. Please choose a different one!`,
      });
    }
  }
  return res.status(200).json({
    msg: err.message || err,
    isSuccess: false,
  });
};

module.exports = {
  asyncHandler,
  error404,
  errorHandler,
};
