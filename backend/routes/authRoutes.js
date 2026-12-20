const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {

    try{

        const {username, email, password} = req.body;

        if (!username || !email || !password) {
        
            return res.status(400).json({
        
                message: "Username, email and password are required."
            });
        }

        const existuser = await User.findOne({email: email.trim().toLowerCase()});

        if (existuser){

            return res.status(409).json({message: "An account with this email alrready exists"});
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
    catch(error){

        console.error("Registration error:", error);
        res.status(500).json({message: "Server error"});
    }
});

module.exports = router;