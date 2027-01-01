const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({

    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: {
    
        message: "Too many authentication attempts. Please try again later."
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});

module.exports = authLimiter;   