var express = require('express');
var router = express.Router();

const ctrlHelp = require('../controllers/help');

/* GET home page. */
router.get('/', ctrlHelp.help);

module.exports = router;