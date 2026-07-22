const express = require("express");

const router = express.Router();


const authMiddleware = require("../middleware/auth.middleware");

const messageController = require("../controllers/message.controller");



router.post(

    "/",

    authMiddleware,

    messageController.createMessage

);



router.get(

    "/:conversationId",

    authMiddleware,

    messageController.listMessages

);



module.exports = router;