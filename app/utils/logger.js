const winston = require("winston");
const { combine, timestamp, printf } = winston.format;

const consoleFormat = () => {
  return combine(
    timestamp({ format: "YYYY-MM-DD HH:mm:ss.SSS ZZ" }),
    printf(({ timestamp, level, message }) => {
      return `${timestamp} :: ${level} :: ${message}`;
    })
  );
};

const logger = winston.createLogger({
  level: "info",
  format: consoleFormat(),
  transports: [
    new winston.transports.File({
      filename: "logs/error.log",
      level: "error",
      colorize: false,
      handleExceptions: true,
      timestamp: true,
    }),

    new winston.transports.File({
      filename: "logs/combined.log",
      colorize: false,
      handleExceptions: true,
      timestamp: true,
    }),
  ],
});

logger.stream = {
  write: function (message, encoding) {
    logger.info(message);
  },
};

if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: winston.format.simple(),
      colorize: true,
    })
  );
}

module.exports = logger;
