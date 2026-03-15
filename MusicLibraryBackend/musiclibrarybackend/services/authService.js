
const User = require("../models/User");
const Role = require("../models/Role");
const UserRole = require("../models/UserRole");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const sendEmail = require("../utils/sendEmail");

const registerUser = async (data) => {
  const { name, email, phone, password } = data;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const user = await User.create({
    name,
    email,
    phone,
    password: hashedPassword,
    otp,
    otpExpiry: Date.now() + 5 * 60 * 1000, 
    isVerified: false
  });

  const role = await Role.findOne({ name: "user" });

  if (!role) {
    throw new Error("Default role not found");
  }

  await UserRole.create({
    userId: user._id,
    roleId: role._id
  });

  
  await sendEmail(email, otp);

  return { user };
};

const verifyOTP = async ({ email, otp }) => {

  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  if (user.otp !== otp) {
    throw new Error("Invalid OTP");
  }

  if (user.otpExpiry < Date.now()) {
    throw new Error("OTP expired");
  }

  user.isVerified = true;
  user.otp = null;
  user.otpExpiry = null;

  await user.save();

  const userRole = await UserRole.findOne({ userId: user._id }).populate("roleId");

  const roleName = userRole.roleId.name;

  const token = generateToken(user._id, roleName);

  return { user, token };
};

const resendOTP = async (email) => {

  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.otp = otp;
  user.otpExpiry = Date.now() + 5 * 60 * 1000;

  await user.save();

  await sendEmail(email, otp);

};

const loginUser = async (data) => {
  const { email, password } = data;

  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid credentials");
  }


  if (!user.isVerified) {
    throw new Error("Please verify OTP before login");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const userRole = await UserRole.findOne({ userId: user._id }).populate("roleId");

  const roleName = userRole.roleId.name;

  const token = generateToken(user._id, roleName);

  return { user, token };
};
const crypto = require("crypto");

const forgotPassword = async (email) => {

  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  user.resetToken = resetToken;
  user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;

  await user.save();

  const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

  await sendEmail(email, `Reset your password: ${resetLink}`);

};
const resetPassword = async ({ token, password }) => {

  const user = await User.findOne({
    resetToken: token,
    resetTokenExpiry: { $gt: Date.now() }
  });

  if (!user) {
    throw new Error("Invalid or expired token");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  user.password = hashedPassword;
  user.resetToken = null;
  user.resetTokenExpiry = null;

  await user.save();

};

module.exports = {
  registerUser,
  verifyOTP,
  resendOTP,
  loginUser,
  forgotPassword,
  resetPassword
};