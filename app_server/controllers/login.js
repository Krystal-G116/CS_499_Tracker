/* GET login page  */
const login = (req, res) => {
    res.render('login', {title: 'Login to Account'});
};

module.exports = {
    login
};