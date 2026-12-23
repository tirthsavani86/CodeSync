const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const router = express.Router();

router.post("/register", async (req, res) => {

    try {

        const { username, email, password } = req.body;

        if (!username || !email || !password) {

            return res.status(400).json({

                message: "Username, email and password are required."
            });
        }

        const existuser = await User.findOne({

            email: email.trim().toLowerCase()
        });

        if (existuser) {

            return res.status(409).json({

                message: "An account with this email already exists"
            });
        }

        const hashpassword = await bcrypt.hash(password, 12);

        const newuser = await User.create({

            username,
            email: email.trim().toLowerCase(),
            password: hashpassword
        });

        res.status(201).json({

            message: "Registration Successful",
            user: {

                id: newuser._id,
                username: newuser.username,
                email: newuser.email
            }
        });
    }
    catch (error) {

        console.error("Registration error:", error);
        res.status(500).json({ message: "Server error" });
    }
});


router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const nouser = await User.findOne({

            email: email.trim().toLowerCase()
        });

        if (!nouser) {

            return res.status(401).json({
                message: "Incorrect email or password"
            });
        }

        const ismatch = await bcrypt.compare(

            password,
            nouser.password
        );

        if (!ismatch) {

            return res.status(401).json({
                message: "Incorrect email or password"
            });
        }

        const token = jwt.sign(

            {
                _id: nouser._id,
                email: nouser.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "5s"
            }
        );

        res.cookie("token", token, {

            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 5000
        });

        res.status(200).json({

            message: "Login Successful",
            user: {
                id: nouser._id,
                username: nouser.username,
                email: nouser.email
            }
        });

    }
    catch (error) {

        console.error("Login error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;