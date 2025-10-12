const mongoose = require('mongoose');
const Vehicle = require('../models/vehicles');
const Model = mongoose.model('vehicles');

// GET: /vehicles
const vehicleList = async(req, res) => {
    const q = await Model.find({})
        .exec();

    if (!q) {
        return res.status(404)
                .json(err);
    } else {
        return res
            .status(200)
            .json(q);
    }
};

module.exports = {
    vehicleList
};