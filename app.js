const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes.js");
const {
  requireAuth,
  checkCurrentUser,
} = require("./middlewares/authMiddleware.js");

const app = express();

// middleware
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser());
app.use(checkCurrentUser);

// view engine
app.set("view engine", "ejs");

// database connection
const dbURI = process.env.MONGO_URI;
const port = process.env.PORT || 3000;

async function connectDb() {
  try {
    await mongoose.connect(dbURI, {
      dbName: "jwt-auth",
    });
    app.listen(port);
  } catch (error) {
    console.log(error);
  }
}

connectDb();

// routes
app.get("/", (req, res) =>
  res.render("home", {
    title: "Ninja Smoothies",
  }),
);
app.get("/smoothies", requireAuth, (req, res) =>
  res.render("smoothies", {
    title: "Smoothie Recipes",
  }),
);
app.use("/", authRoutes);
