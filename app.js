const express = require('express');
const morgan = require('morgan');
const globalErrorHandler = require('./controller/errorController');
const AppError = require('./utils/appError')
const TourRouter = require('./routes/TourRouter');
const UserRouter = require('./routes/UserRouter');
const app = express();

app.use(express.static(`${__dirname}/public`));

//middleWares
app.use(express.json()); // using for parsing JSON.
app.use(morgan('dev')); // using for all information about an rout
app.use((req, res, next) => {
  console.log('hello form midlleWare ');
  next();
});

app.use('/api/v1/tours', TourRouter);
app.use('/api/v1/users', UserRouter);

//if we write an URL that not exists
app.all('*', (req, res, next) => {
  // const err = new Error(`Not found this URL ${req.originalUrl} `);
  // err.status = 'error';
  // err.statusCode = 404 ;
  next( new AppError(`Not found this URL ${req.originalUrl} `));
});

app.use(globalErrorHandler);

module.exports = app;
