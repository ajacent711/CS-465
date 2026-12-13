const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Authenticate JSON Web Tokens
function authenticateJWT(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.sendStatus(401);
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        return res.sendStatus(401);
    }

    jwt.verify(parts[1], process.env.JWT_SECRET,
        { algorithms: ['HS256'] }, (err, decoded) => {
            if (err) {
                return res.sendStatus(401);
            }

            req.auth = decoded;
            next();
        }
    );
}

// Authentication routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Public trip routes
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Protected trip routes
router.post('/trips', authenticateJWT, tripsController.tripsAddTrip);
router.put('/trips/:tripCode', authenticateJWT, tripsController.tripsUpdateTrip);
router.delete('/trips/:tripCode', authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;
