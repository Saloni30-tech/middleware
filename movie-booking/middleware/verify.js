const express=require("express")
const app=express();

function verifyAge(req, res, next) {
    const { age } = req.body;
    if (age === undefined || age === null || typeof age !== 'number' || age <= 0) {
        return res.status(400).json({
            message: 'Bad Request: Please provide a valid age'
        });
    }
    if (age < 18) {
        return res.status(403).json({
            message: 'Forbidden: You must be 18 or older to book a ticket'
        });
    }

    next();
}
module.exports = verifyAge;