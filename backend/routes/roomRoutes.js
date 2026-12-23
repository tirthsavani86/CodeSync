const express = require("express");
const auth = require("../middleware/authMiddleware");
const router = express.Router();
router.use(auth);

const Room = require("../models/Room");

router.get("/", async (req, res) => {

    try {
    
        const { language, name } = req.query;
        const filter = {};

        if (language) {
    
            filter.language = language;
        }

        if (name) {
    
            filter.name = name;
        }

        const rooms = await Room.find(filter);
        res.status(200).json(rooms);
    }
    catch (error) {
    
        res.status(500).json({
            message: error.message
        });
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
    } 
    catch (error) {

        res.status(400).json({ message: error.message });
    }
});

router.post("/", async (req, res) => {
    try {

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
    } 
    catch (error) {

        res.status(400).json({ message: error.message });
    }
});

router.put("/:roomId", async (req, res) => {

    try {

        const { name, language } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (language !== undefined) updates.language = language;

        if (Object.keys(updates).length === 0) {
        
            return res.status(400).json({
        
                message: "Provide a room name or language to update"
            });
        }

        const room = await Room.findByIdAndUpdate(
            req.params.roomId,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!room) {
        
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json(room);
    }
    catch (error) {
        
        res.status(400).json({
            message: error.message
        });
    }
});

router.delete("/:roomId", async(req, res) => {

    try{

        const room = await Room.findByIdAndDelete(req.params.roomId);
        
        if(!room){

            return res.status(404).json({

                message: "Room not found"
            });
        }
        res.status(200).json(room);
    }
    catch(error){

        res.status(500).json({message: error.message });
    }
});

module.exports = router;