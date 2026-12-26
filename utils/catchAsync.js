module.exports = fn => {
  return (req, res, next) => 
    fn(req,res,next)
    .catch(err => next(err));;
};
 //for this >>> catch(err => next(err)) we can use this >>> catch(next)