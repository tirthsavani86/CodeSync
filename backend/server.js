const express = require("express");
const roomRoutes = require("./routes/roomRoutes");

const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ message: "CodeSync API is running!" });
});

app.use("/api/rooms", roomRoutes);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});