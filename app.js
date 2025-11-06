require("dotenv").config();
const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const cors = require("cors");

const routers = require("./app/routes");
const app = express();
app.use(express.static('public'));

// Enable CORS middleware
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = ['http://localhost:4000', 'https://games.coact.live'];
    if (allowedOrigins.indexOf(origin) !== -1 || !origin) { // Allow non-origin requests (like from Postman)
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control'],
  credentials: true, // Allow cookies to be sent with cross-origin requests
}));

// Middleware setup
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/apis", routers);

// Catch 404 errors
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    const status = err.status || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({
        isSuccess: false,
        error: message
    });
});

module.exports = app;
