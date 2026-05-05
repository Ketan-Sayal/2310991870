// controllers/notificationController.js

const Notification = require("../models/Notification");
const Log = require("../utils/logger");

exports.getNotifications = async (req, res) => {
  try {
    const { studentId, page = 1, limit = 10, notification_type } = req.query;

    const query = { studentId };
    if (notification_type) query.type = notification_type;

    const notifications = await Notification.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    await Log("backend", "info", "controller", "Fetched notifications");

    res.json({ notifications });
  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    res.status(500).json({ error: "Failed to fetch" });
  }
};

// CREATE notification
exports.createNotification = async (req, res) => {
  try {
    const { studentId, type, message } = req.body;

    const newNotification = await Notification.create({
      studentId,
      type,
      message,
    });

    await Log("backend", "info", "controller", "Notification created");

    res.status(201).json(newNotification);
  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    res.status(500).json({ error: "Failed to create" });
  }
};

// MARK AS READ
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    await Log("backend", "info", "controller", "Marked as read");

    res.json(notification);
  } catch (err) {
    await Log("backend", "error", "controller", err.message);
    res.status(500).json({ error: "Failed to update" });
  }
};