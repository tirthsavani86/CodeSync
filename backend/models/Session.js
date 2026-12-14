const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({

    room: {
    
        type: mongoose.Schema.Types.ObjectId,
        ref: "Room",
        required: [true, "Room reference is required"]
    },

    participants: [{

        type: mongoose.Schema.Types.ObjectId,
        ref : "User"
    }],

    createdAt: {

        type: Date,
        default: Date.now
    }
});

const Session = mongoose.model("Session", sessionSchema);

module.exports = Session;