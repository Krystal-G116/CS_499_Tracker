/* GET homepage  */
const index = (req, res) => {
    res.render('index', {title: 'Your Company Name'});
};

module.exports = {
    index
};