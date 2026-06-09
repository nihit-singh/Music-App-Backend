const jwt = require('jsonwebtoken');

async function authArtist(req, res, next){
    const token = req.cookies.token;

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        if (decoded.role !== 'artist') {
            return res.status(403).json({ message: "You dont have access" });
        }

        req.user = decoded;

        next();
    }
    catch(err){
        if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Unauthorized" });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}

async function authUser(req, res, next){
    const token = req.cookies.token;

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        req.user = decoded;
        
        if (decoded.role !== 'user') {
            return res.status(403).json({ message: "You dont have access" });
        }

        next();
    }
    catch(err){
        if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Unauthorized" });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = {authArtist, authUser};