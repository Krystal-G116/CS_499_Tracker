const express = require('express');
const router = express.Router();

const vehicleCntrl = require('../controllers/vehicle');

router.route('/vehicles').get(vehicleCntrl.vehicleList);

module.exports = router;