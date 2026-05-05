const express = require("express");
const router = express.Router();
const controller = require("../controllers/notificationController");

router.get("/", controller.getNotifications);
router.post("/", controller.createNotification);
router.patch("/:id", controller.markAsRead);

module.exports = router;