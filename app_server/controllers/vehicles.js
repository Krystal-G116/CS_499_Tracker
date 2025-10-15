//const Vehicle = require('../models/vehicle');

const urlEndpoint = 'http://localhost:3000/api/vehicles';
const options = {
    method: 'GET',
    headers: { Accept: 'application/json' }
};

const vehicles = async function(req, res, next) {
    let message = ''; 
    await fetch(urlEndpoint, options)
        .then((res) => res.json())
        .then((json) => {
            
            res.render('vehicles', {
                title: 'Available Vehicles',
                data: json.data,
                tags: json.tags,
                message
            });
        })
        .catch((err) => res.status(500).send(err.message));
};

module.exports = {
    vehicles
};