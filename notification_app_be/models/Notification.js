// models/Notification.js

const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  studentId: Number,
  type: {
    type: String,
    enum: ["Event", "Result", "Placement"],
  },
  message: String,
  isRead: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Notification", notificationSchema);