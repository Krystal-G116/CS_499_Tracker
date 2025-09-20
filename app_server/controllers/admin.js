/* GET homepage */
const admin = (req, res) => {
    res.render('admin', {title: 'Administrative Side'});
};

module.exports = {
    admin
};