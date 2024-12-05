require("dotenv").config();
const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
<<<<<<< HEAD
const cors = require("cors");
=======
>>>>>>> a2dee54e0ab24101b1c37ee4436ebb557d824022

const routers = require("./app/routes");

const app = express();

<<<<<<< HEAD
// Enable CORS middleware to allow cross-origin requests
app.use(cors({
  origin: 'http://localhost:4000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
=======
// // view engine setup
// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "pug");  // Changed from 'jade' to 'pug'
>>>>>>> a2dee54e0ab24101b1c37ee4436ebb557d824022

// middleware setup
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// routes
app.use("/apis", routers);
<<<<<<< HEAD
app.use(function(req, res, next) {
    next(createError(404));
});
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    const status = err.status || 500;
    const message = err.message || "Internal Server Error";

=======

// catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});
// error handler
app.use(function(err, req, res, next) {
    // Set locals for development environment (optional for debugging)
    res.locals.message = err.message;
    res.locals.error = req.app.get("env") === "development" ? err : {};

    // Return a JSON response instead of rendering an error page
    const status = err.status || 500;
    const message = err.message || "Internal Server Error";

    // Send JSON error response
>>>>>>> a2dee54e0ab24101b1c37ee4436ebb557d824022
    res.status(status).json({
        isSuccess: false,
        error: message
    });
});

<<<<<<< HEAD
=======
// error handler
// app.use(function(err, req, res, next) {
//     // set locals, only providing error in development
//     res.locals.message = err.message;
//     res.locals.error = req.app.get("env") === "development" ? err : {};

//     // render the error page
//     res.status(err.status || 500);
//     res.render("error");
// });

>>>>>>> a2dee54e0ab24101b1c37ee4436ebb557d824022
module.exports = app;
