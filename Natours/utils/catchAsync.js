// Understand this why we write like this
module.exports =  fn => {
  return (req, res, next) => {
    fn(req, res, next).catch(err => next(err));
  };
};