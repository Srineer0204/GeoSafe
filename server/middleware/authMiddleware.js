const jwt = require("jsonwebtoken");

const authMiddleware = (req,res,next) => {
    const token = req.cookies.accessToken;
    if(!token) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        req.user = decoded;
        next();
    } catch(err) {
        if(err.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Accesss token expired"
            });
        }

        return res.status(401).json({
            message: "Invalid access token"
        });
    }
};

module.exports = authMiddleware;