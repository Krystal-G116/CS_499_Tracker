/* GET homepage */
const account = (req, res) => {
    res.render('account', {title: 'Account Information'});
};

module.exports = {
    account
};