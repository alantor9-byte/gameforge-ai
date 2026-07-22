const conversationService = require("../services/conversation.service");


async function createConversation(req, res) {

    try {

        const conversation = await conversationService.createConversation(
            req.user.id,
            req.body.title
        );


        res.status(201).json({

            message: "Conversa criada com sucesso",

            conversation

        });


    } catch(error) {


        res.status(400).json({

            error:error.message

        });


    }

}



async function listConversations(req,res){

    try {


        const conversations = await conversationService.listConversations(
            req.user.id
        );


        res.json(conversations);



    } catch(error){


        res.status(500).json({

            error:error.message

        });


    }

}



module.exports = {

    createConversation,

    listConversations

};