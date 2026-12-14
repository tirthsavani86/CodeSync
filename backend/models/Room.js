const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({

    name: {

        type: String,
        required: [true, "Room name is required"]
    },

    language: {

        type: String,
        required: [true, "Language is required"]
    },

    createdAt: {

        type: Date,
        default: Date.now
    }
});

roomSchema.index({ language: 1 });

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;