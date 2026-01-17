const { Router } = require("express");
const UserRouter = Router();
const { userModel } = require("../db/db");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const bcrypt = require("bcrypt");
const zod = require("zod");
const JWT_USER = process.env.JWT_USER;
const { userAuthMiddleware } = require("../middleware/userAuth");

UserRouter.post("/userInformation", async (req, res) => {
  const {
    name,
    email,
    company,
    role,
    city,
    area,
    lon,
    lat,
    contact,
    batch,
    college,
  } = req.body;

  try {
    await userModel.create({
      name,
      email,
      company,
      role,
      city,
      area,
      lon,
      lat,
      contact,
      batch,
      college,
    });

    res.json({
      message: "Information Stored",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating user",
      error: error.message || error,
    });
  }
});

UserRouter.get("/dashboard", async (req, res) => {
  try {
    const data = await userModel.find({});
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
});

module.exports = {
  UserRouter,
};
