const mongoose = require('mongoose');
const validator = require('validator');


//Schema (learn how to write this)
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please tell your name!']
    },
    email: {
        type: String,
        required: [true,'Please provide your name'],
        unique : true,
        lowercase: true,
        validate: [validator.isEmail,'Please provide a valid email']
    },
    photo: String,
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlenght: 8
    },
    passwordConfirm: {
        type: String,
        required: [true, 'Please confirm your password']
    }

});

const User = mongoose.model('User', userSchema);
module.exports = User;