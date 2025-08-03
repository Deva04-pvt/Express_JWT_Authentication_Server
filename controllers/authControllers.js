const express = require("express");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const registerUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const userExists = await User.findOne({ username, email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message:
          "A user already exists with the same username or email. Please use different credentials.",
      });
    }

    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: role || "user",
    });
    await newUser.save();

    if (newUser) {
      return res.status(201).json({
        success: true,
        message: `User Registered Successfully.`,
        user: newUser,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Some Error Occured. Please try again later.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: `Error Occured: ${err}`,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User does not exist. Please use different credentials.",
      });
    }

    const hashedPassword = user.password;
    const isCorrectPassword = await bcryptjs.compare(password, hashedPassword);

    if (!isCorrectPassword) {
      return res.status(401).json({
        success: false,
        message: "Incorrect Password. Please try again.",
      });
    }

    const bearerToken = await jwt.sign(
      {
        userID: user._id,
        username: user.username,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      }
    );

    res.status(200).json({
      success: true,
      message: "User logged in Successfully.",
      accessToken: bearerToken,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: `Error Occured: ${err}`,
    });
  }
};

const changePassword = async (req, res) => {
  const { email, password, newPassword } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User does not exist. Please use different credentials.",
    });
  }

  const hashedPassword = user.password;
  const isCorrectPassword = await bcryptjs.compare(password, hashedPassword);

  if (!isCorrectPassword) {
    return res.status(401).json({
      success: false,
      message: "Incorrect Password. Please try again.",
    });
  }
  const salt = await bcryptjs.genSalt(10);
  const newHashedPassword = await bcryptjs.hash(newPassword, salt);

  const updatedUser = await User.updateOne(
    { email },
    { password: newHashedPassword }
  );

  if (!updatedUser){
    return res.status(401).json({
      success: false,
      message: "Some error occured. Please try again.",
    }); 
  }

  res.status(200).json({
    success: true,
    message: "Password updated Successfully.",
  });

};

module.exports = {
  registerUser,
  loginUser,
  changePassword
};
