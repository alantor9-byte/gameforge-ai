const express = require("express");
const cors = require("cors");

const connectDatabase = require("./config/database");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const gameRoutes = require("./routes/game.routes");
const profileRoutes = require("./routes/profile.routes");
const conversationRoutes = require("./routes/conversation.routes");
const messageRoutes = require("./routes/message.routes");

const app = express();


connectDatabase();


app.use(cors());

app.use(express.json());


app.use("/auth", authRoutes);

app.use("/users", userRoutes);

app.use("/games", gameRoutes);

app.use("/games/profile", profileRoutes);

app.use("/ai/conversation", conversationRoutes);

app.use("/ai/message", messageRoutes);

app.get("/", (req,res)=>{

    res.json({

        status:"online",

        project:"GameForge AI API",

        database:"connected"

    });

});


module.exports = app;