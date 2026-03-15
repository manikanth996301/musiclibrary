
const authService = require("../services/authService");
const UserDTO = require("../dtos/UserDTO");

const register = async (req, res) => {
  try {
    const { user, token } = await authService.registerUser(req.body);

    const userDTO = new UserDTO(user);

    res.status(201).json({
      user: userDTO,
      token
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const verifyOTP = async (req, res) => {
  try {

    const { user, token } = await authService.verifyOTP(req.body);

    const userDTO = new UserDTO(user);

    res.status(200).json({
      message: "OTP verified successfully",
      user: userDTO,
      token
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const resendOTP = async (req, res) => {
  try {

    await authService.resendOTP(req.body.email);

    res.status(200).json({
      message: "OTP resent successfully"
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { user, token } = await authService.loginUser(req.body);

    const userDTO = new UserDTO(user);

    res.status(200).json({
      user: userDTO,
      token
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const forgotPassword = async (req, res) => {
  try {

    await authService.forgotPassword(req.body.email);

    res.status(200).json({
      message: "Password reset link sent to email"
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
const resetPassword = async (req, res) => {
  try {

    await authService.resetPassword(req.body);

    res.status(200).json({
      message: "Password reset successful"
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  register,
  verifyOTP,
  resendOTP,
  login,
  forgotPassword,
  resetPassword
};