
const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// Retrieve all trips from MongoDB
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});

        if (!trips || trips.length === 0) {
            return res.status(404).json({
                message: 'No trips found'
            });
        }

        return res.status(200).json(trips);
    } catch (err) {
        console.error('Error retrieving trips:', err);

        return res.status(500).json({
            message: 'Error retrieving trips'
        });
    }
};

module.exports = {
    tripsList
};
