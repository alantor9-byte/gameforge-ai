const prisma = require("../prisma/client");


async function createConversation(userId, title) {


    const conversation = await prisma.conversation.create({

        data: {

            title,

            userId

        }

    });


    return conversation;

}



async function listConversations(userId){


    return await prisma.conversation.findMany({

        where:{
            userId
        },

        include:{
            messages:true
        },

        orderBy:{
            createdAt:"desc"
        }

    });


}



module.exports = {

    createConversation,

    listConversations

};