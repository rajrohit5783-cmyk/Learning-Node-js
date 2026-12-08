const jwt = require('jsonwebtoken');
const User = require('./../models/userModel');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');


const signToken = id => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { // can be also written as {id: id} both are same thing acc to es6 as same name
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
}

exports.singup = catchAsync(async (req, res, next) => {
  // const newUser = await User.create(req.body); this should not be used as this is not a good way to get the userdetails as it is easy to access the detials(understand this properly throough ai)
  const newUser = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
  });

  const token = signToken(newUser._id); //Could have used the below code without creating a new function called signToken simply by using the below code  
  // jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
  //   expiresIn: process.env.JWT_EXPIRES_IN,
  // });

  res.status(201).json({
    status: 'success',
    token,
    data: {
      user: newUser,
    },
  });
});

exports.login = catchAsync(async(req, res, next) => {
  // const email = req.body.email; we can do the same thing just like below

  const { email, password } = req.body;

  //1) Check if email and passowrd exists
  if (!email || !password) {
    return next(new AppError('Please provide email and password!', 400));
  }

  // 2) Check if user exists && password is correct
//   const user = User.findOne({email: email}) Both are same thing acc to ES6
  const user =await User.findOne({ email }).select('+password');
  // const correct = await user.correctPassword(password, user.password); can also be used if pass this in if along with !user

  if(!user || !(await user.correctPassword(password, user.password))){ //used both at one time so that hacker doesnot understand which is incoorect the password or the email
    return next(new AppError('Incorrect email or password', 401));
  }

  // console.log(user);
  // 3) If everything ok, send token to client
  // const token = '';
  const token = signToken(user._id);
  res.status(200).json({
    status: 'success',
    token,
  });
});
