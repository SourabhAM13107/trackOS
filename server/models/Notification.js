const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    drive: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Drive",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "new_drive",
        "deadline_reminder",
        "application_update",
        "interview_update",
        "drive_update",
      ],
      default: "new_drive",
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },

    readAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate notifications for the same student and drive.
notificationSchema.index(
  { user: 1, drive: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);