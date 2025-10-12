// Variables created on generation of the express project through node
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Routers used to interact with different pages
var indexRouter = require('./app_server/routes/index');
var vehicleRouter = require('./app_server/routes/vehicles');
var usersRouter = require('./app_server/routes/users');
var loginRouter = require('./app_server/routes/login');
var helpRouter = require('./app_server/routes/help');
var adminRouter = require('./app_server/routes/admin');
var accountRouter = require('./app_server/routes/account');
var apiRouter = require('./app_api/routes/index');

var app = express();
require('./app_api/models/db');
// view engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'pug'); // changed from jade to pug as jade is deprecated

// Generated on creation of the express project
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Use routers and application to route given paths to respective pages
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/login', loginRouter);
app.use('/help', helpRouter);
app.use('/admin', adminRouter);
app.use('/account', accountRouter);
app.use('/vehicles', vehicleRouter);
app.use('/api', apiRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
