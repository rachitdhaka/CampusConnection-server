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

UserRouter.put("/update", async (req, res) => {
  const { email, ...updateFields } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "Email is required to identify the user",
    });
  }

  try {
    const updatedUser = await userModel.findOneAndUpdate(
      { email },
      { $set: updateFields },
      { new: true, runValidators: true },
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating profile",
      error: error.message || error,
    });
  }
});

UserRouter.get("/profile", async (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({
      message: "Email is required to identify the user",
    });
  }

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching profile",
      error: error.message,
    });
  }
});

module.exports = {
  UserRouter,
};
