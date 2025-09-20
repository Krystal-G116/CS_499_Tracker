/* GET homepage */
const help = (req, res) => {
    res.render('help', {title: 'Help with your Rental'});
};

module.exports = {
    help
};