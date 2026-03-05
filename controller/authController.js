const User = require("../models/User.js");
const jwt = require("jsonwebtoken");

// handle error
const handleError = (error) => {
  // console.log(error.message, error.code);
  let err = {
    email: "",
    password: "",
  };

  // incorrect email/password
  if (
    error.message === "Incorrect email" ||
    error.message === "Incorrect password"
  ) {
    err.email = "Invalid email or password";
    err.password = "Invalid email or password";
    return err;
  }

  // duplicate error code
  if (error.code === 11000) {
    err.email =
      "This email is already registered. Please log in or use a different email.";
    return err;
  }

  // validation error
  if (error.message.includes("user validation failed")) {
    Object.values(error.errors).forEach(({ properties }) => {
      err[properties.path] = properties.message;
    });
  }

  return err;
};

// create token
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });
};

const signup_get = function (req, res) {
  res.render("../views/signup.ejs", {
    title: "Sign Up",
  });
};

const signup_post = async function (req, res) {
  const { email, password } = req.body;
  try {
    const user = await User.create({
      email,
      password,
    });
    const token = createToken(user._id);
    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 3,
      secure: true,
    });
    res.status(201).json({ user: user._id });
  } catch (error) {
    const err = handleError(error);
    res.status(400).json(err);
  }
};

const login_get = function (req, res) {
  res.render("../views/login.ejs", {
    title: "Login",
  });
};

const login_post = async function (req, res) {
  const { email, password } = req.body;
  try {
    const user = await User.login(email, password);
    const token = createToken(user._id);
    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 3,
      secure: true,
    });
    res.status(200).json({ user: user._id });
  } catch (error) {
    const err = handleError(error);
    res.status(400).json(err);
  }
};

const logout_get = function (req, res) {
  res.cookie("jwt", "", { maxAge: 1 });
  res.redirect("/");
};

module.exports = {
  signup_get,
  signup_post,
  login_get,
  login_post,
  logout_get,
};
