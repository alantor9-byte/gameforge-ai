const express = require("express");

const router = express.Router();


const authMiddleware = require("../middleware/auth.middleware");

const conversationController = require("../controllers/conversation.controller");



router.post(
    "/",
    authMiddleware,
    conversationController.createConversation
);



router.get(
    "/",
    authMiddleware,
    conversationController.listConversations
);



module.exports = router;