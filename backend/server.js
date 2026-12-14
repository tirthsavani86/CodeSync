require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const roomRoutes = require("./routes/roomRoutes");

const app = express();

app.use(express.json());

app.use("/api/rooms", roomRoutes);

const startServer = async () => {

  await connectDB();

  app.listen(process.env.PORT, () => {
    
    console.log(`Server running on port ${process.env.PORT}`);
  });
};

startServer();