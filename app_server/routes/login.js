var express = require('express');
var router = express.Router();

const ctrlLogin = require('../controllers/login');

/* GET login */
router.get('/', ctrlLogin.login);

module.exports = router;