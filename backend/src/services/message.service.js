const prisma = require("../prisma/client");


async function createMessage(userId, data) {


    const conversation = await prisma.conversation.findFirst({

        where:{
            id:data.conversationId,
            userId:userId
        }

    });


    if(!conversation){

        throw new Error(
            "Conversa não encontrada"
        );

    }



    const message = await prisma.message.create({

        data:{

            content:data.content,

            role:"user",

            conversationId:data.conversationId

        }

    });



    return message;

}



async function listMessages(userId, conversationId){


    const conversation = await prisma.conversation.findFirst({

        where:{
            id:conversationId,
            userId:userId
        }

    });



    if(!conversation){

        throw new Error(
            "Conversa não encontrada"
        );

    }



    return await prisma.message.findMany({

        where:{
            conversationId
        },

        orderBy:{
            createdAt:"asc"
        }

    });


}



module.exports={

    createMessage,

    listMessages

};