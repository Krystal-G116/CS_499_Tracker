var express = require('express');
var router = express.Router();

const ctrlAdmin = require('../controllers/admin');

/* GET home page. */
router.get('/', ctrlAdmin.admin);

module.exports = router;
