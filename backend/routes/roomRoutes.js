const express = require("express");
const router = express.Router();

let rooms = [];

router.get("/", (req, res) => {

    res.json(rooms);
});

router.post("/", (req, res) => {

    const {name, language} = req.body;

    if (!name || !language){

        return res.status(400).json({

            message: "Room name and language are required"
        });
    }

    const newRoom = {
        id: Date.now().toString(),
        name,
        language
    };

    rooms.push(newRoom);

    res.status(201).json(newRoom);
});

router.get("/:roomID", (req, res) => {

    const room = rooms.find(
        
        room => room.id === req.params.roomID
    );

    if (!room){

        return res.status(404).json({

            message: "Room not found"
        });
    }

    res.json(room);
})

module.exports = router;