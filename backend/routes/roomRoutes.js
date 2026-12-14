const express = require("express");
const router = express.Router();

const Room = require("../models/Room");

router.get("/", async (req, res) => {

    try {
    
        const rooms = await Room.find();
        res.status(200).json(rooms);
    }
    catch (error) {
    
        res.status(500).json({ message: error.message });
    }   
});

router.get("/:id", async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json(room);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
router.post("/", async (req, res) => {
    try {

        console.log("Request body:", req.body);
        console.log("Content-Type:", req.headers["content-type"]);
        const { name, language } = req.body;

        if (!name || !language) {
            return res.status(400).json({
                message: "Room name and language are required"
            });
        }

        const newRoom = await Room.create({
            name,
            language
        });

        res.status(201).json(newRoom);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;