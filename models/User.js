const mongoose = require("mongoose");
const { isEmail } = require("validator");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Please enter an email"],
    unique: true,
    lowercase: true,
    trim: true,
    validate: [isEmail, "Please enter a valid email"],
  },
  password: {
    type: String,
    required: [true, "Please enter password"],
    minlength: [6, "Password must be at least 6 characters"],
    trim: true,
  },
});

// mongoose hook pre/post (common to event emiter)
userSchema.pre("save", async function () {
  const salt = await bcrypt.genSalt();
  // this === login info
  this.password = await bcrypt.hash(this.password, salt);
});

// method for login
userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email }); // User.findOne()
  if (!user) {
    throw new Error("Incorrect email");
  }
  const auth = await bcrypt.compare(password, user.password);
  if (!auth) {
    throw new Error("Incorrect password");
  }
  return user;
};

const User = mongoose.model("user", userSchema);

module.exports = User;
