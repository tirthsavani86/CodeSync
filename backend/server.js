require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const roomRoutes = require("./routes/roomRoutes");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors({

  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/rooms", roomRoutes);
app.use("/api/auth", authRoutes);

const startServer = async () => {

  await connectDB();

  app.listen(process.env.PORT, () => {
    
    console.log(`Server running on port ${process.env.PORT}`);
  });
};

startServer();