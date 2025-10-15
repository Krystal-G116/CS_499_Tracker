/* GET homepage */
// const searchData = require('../models/seed');
const urlEndpoint = 'http://localhost:3000/api/vehicles';
const options = {
    method: 'GET',
    headers: { Accept: 'application/json' }
};

const index = async function(req, res, next) {
    let message = ''; 
    await fetch(urlEndpoint, options)
        .then((res) => res.json())
        .then((json) => {
            res.render('index', { title: 'Your Company Name', data: json});
        })
        .catch((err) => res.status(500).send(err.message));
};

/*const index = (req, res) => {
    let tags = getTags();
    res.render('index', { title: 'Your Company Name' , data: tags});
    , 
        data: [...searchData.modelTags],
        entries: searchData.entries});
};*/

module.exports = {
    index
};