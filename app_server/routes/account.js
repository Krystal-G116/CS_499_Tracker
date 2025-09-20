var express = require('express');
var router = express.Router();

const ctrlAccount = require('../controllers/account');

/* GET home page. */
router.get('/', ctrlAccount.account);

module.exports = router;
