const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    try {

        const token = req.cookies.token;

        if (!token) {

            return res.status(401).json({
            
                message: "Access denied. Please log in."
            });
        }

        const decoded = jwt.verify(
            
            token,
            process.env.JWT_SECRET
        );

        const userID = decoded._id;
      
        req.user = {
            
            userId: userID
        };

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token."
        });

    }

};

module.exports = authMiddleware;