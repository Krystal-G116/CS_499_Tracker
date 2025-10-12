var express = require('express');
var router = express.Router();

const ctrlVehicle = require('../controllers/vehicles');

/* GET login */
router.get('/', ctrlVehicle.vehicles);

module.exports = router;