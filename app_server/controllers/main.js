/* GET homepage */
// const searchData = require('../models/seed');

const index = (req, res) => {
    res.render('index', { title: 'Your Company Name' });
    /*, 
        data: [...searchData.modelTags],
        entries: searchData.entries});*/
};

module.exports = {
    index
};