const Notification = require("../models/Notification");

const getNotifications = async (req, res) => {

  try {

    const notifications = await Notification
      .find()
      .sort({ createdAt: -1 })
      .populate("songId");

    res.json(notifications);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

module.exports = {
  getNotifications
};