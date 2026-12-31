const express=require("express")
const app=express();
function authenticate(req, res, next) {
    const apiKey = req.headers['x-api-key'];

    if (apiKey === 'movie123') {
        next();
    } else {
        return res.status(401).json({
            message: 'Invalid API Key'
        });
    }
}

module.exports = authenticate;