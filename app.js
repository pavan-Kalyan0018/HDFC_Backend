require("dotenv").config();
const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");

const routers = require("./app/routes");

const app = express();

// // view engine setup
// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "pug");  // Changed from 'jade' to 'pug'

// middleware setup
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// routes
app.use("/apis", routers);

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
    res.status(status).json({
        isSuccess: false,
        error: message
    });
});

// error handler
// app.use(function(err, req, res, next) {
//     // set locals, only providing error in development
//     res.locals.message = err.message;
//     res.locals.error = req.app.get("env") === "development" ? err : {};

//     // render the error page
//     res.status(err.status || 500);
//     res.render("error");
// });

module.exports = app;
