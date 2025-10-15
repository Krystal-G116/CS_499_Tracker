const mongoose = require('mongoose');
const Vehicle = require('../models/vehicles');
const Model = mongoose.model('vehicles');

// GET: /vehicles
const vehicleList = async(req, res) => {
    const q = await Model.find({})
        .exec();
    const tags = await Model.distinct('make');

    if (!q) {
        return res.status(404)
                .json(err);
    } else {
        // tags.makeTags = await Vehicle.distinct('make');
        // console.log(tags);
        return res
            .status(200)
            .json({data: q, tags: tags});
    }
};

module.exports = {
    vehicleList
};