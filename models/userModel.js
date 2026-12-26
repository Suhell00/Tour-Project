const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'please Enter your name'],
  },
  email: {
    type: String,
    required: [true, 'please Enter your email'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'your email must be valid'],
  },
  photo: String,
  password: {
    type: String,
    required: [true, 'please Enter your Password'],
    minlength: 8,
  },
  passwordConfirm: {
    type: String,
    required: [true, 'please Confirm your Password'],
    // this only works on CREATE and SAVE !!!
    validate: {
      validator: function (el) {
        return el === this.password;
      },
      message: 'passwordConfirm is not same password',
    },
  },
});

userSchema.pre('save', async function (next) {
  //mean agar passwordaka nagorabww ean dastkary nakrabww wata peshtr daxlkrawaw hashesh krawa awa rek bro midllware dwatr w hashy maka chwnka pyshtr hashkrawa wa nabet passwordek dwwjar hashbkret chwnka tekdachet.
  if(!this.isModified('password'))  return next();
//balam agar paswordeky nwe hat lera hashe dakat w aw if ay sare eshnakat
  this.password = await bcrypt.hash(this.password ,12);
  this.passwordConfirm = undefined;
  
});

const User = mongoose.model('User', userSchema);
module.exports = User;
