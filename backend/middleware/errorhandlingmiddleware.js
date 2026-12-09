const errormiddleware = (err, req, res, next) => {
    let statuscode = err.statuscode || err.statusCode || err.status || 500;
    let message = err.message || "INTERNAL SERVER ERROR";

    if (err.name === "MulterError" || err.name === "ValidationError" || err.name === "CastError") {
        statuscode = 400;
    } else if (err.code === 11000) {
        statuscode = 409;
        message = "Duplicate field value already exists";
    }

    res.status(statuscode).json({
        success: false,
        message
    });
};

module.exports = errormiddleware;