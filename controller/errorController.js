const AppError = require("../utils/appError");

// if ID was wrong this function execute.
const handleCastErrorDB = err =>{
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
}

//if name was Duplicate this function execute.
const handleDuplicateFieldsDB = (err)=>{
  const message = `duplicate field value: please use another value! `
  return new AppError(message, 400);
}

const handleValidationErrorDB = (err)=>{
  const errors = Object.values(err.errors).map(el => el.message)
  const message = `Invalid input data. ${errors.join(' ')}`;
  return new AppError(message ,400);
}

const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
}; 

const sendErrorProd = (err,res)=>{
  //Operational, trusted error:send message to client
  if (err.isOperational){
     res.status(err.statusCode).json({
       status: err.status,
       message: err.message,
     });
    //unknown error: dont leak error details
  }else{
    //1) log error
    console.error('ERROR ✅',err);
    //2)Send generic message
     res.status(500).json({
       status: 'error',
       message: 'Something went very wrong',
     });
  }
}

module.exports = (err, req, res, next) => {
  err.status = err.status || 'error';
  err.statusCode = err.statusCode || 500;

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err,res);
    
  } else if (process.env.NODE_ENV === 'production') {
    let error = { ...err, name: err.name, code: err.code, message: err.message };
    if(error.name === 'CastError') error = handleCastErrorDB(error);
    if ( error.code === 11000) error = handleDuplicateFieldsDB(error);
    if (error.name === 'ValidationError') error = handleValidationErrorDB(error);
    sendErrorProd(error,res);
  }
};
