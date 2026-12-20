const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    username: {

        type: String,
        required: [true, "User-name is required"]
    },

    email: {

        type: String,
        required: [true, "E-mail is required"],
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {

        type: String,
        required: true
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;