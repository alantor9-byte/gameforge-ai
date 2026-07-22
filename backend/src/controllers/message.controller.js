const messageService = require("../services/message.service");
const aiService = require("../services/ai.service");
const contextService = require("../services/context.service");



async function createMessage(req, res) {

    try {


        const userMessage = await messageService.createMessage(

            req.user.id,

            req.body

        );

const context = await contextService.getUserContext(
    req.user.id
);

      const aiResponse = await aiService.generateResponse(

    req.body.content,

    context

);


        const assistantMessage = await aiService.saveAIMessage(

            req.body.conversationId,

            aiResponse

        );



        res.status(201).json({


            userMessage,


            assistantMessage


        });



    } catch(error) {


        res.status(400).json({

            error:error.message

        });


    }

}





async function listMessages(req,res){

    try{


        const messages = await messageService.listMessages(

            req.user.id,

            req.params.conversationId

        );


        res.json(messages);



    }catch(error){


        res.status(400).json({

            error:error.message

        });


    }

}




module.exports={

    createMessage,

    listMessages

};