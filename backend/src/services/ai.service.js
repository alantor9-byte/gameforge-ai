const prisma = require("../prisma/client");



async function generateResponse(message, context){


    const text = message.toLowerCase();


    let playerInfo = "";


    if(context.profiles.length > 0){


        const profile = context.profiles[0];


        playerInfo =
        `Você joga ${profile.game.name}, 
seu nick é ${profile.nickname},
seu rank atual é ${profile.rank},
servidor ${profile.server},
campeão principal ${profile.mainCharacter}.`;

    }



    let response =
    `${playerInfo}

Estou analisando seu perfil gamer.`;



    if(text.includes("rank")){


        response +=

        " Para melhorar seu rank, foque em consistência, análise de partidas, controle de visão e evolução das suas principais habilidades.";

    }



    if(text.includes("league") || text.includes("lol")){


        response +=

        " Como jogador de League of Legends, recomendo dominar poucos campeões, melhorar farm, visão de mapa e revisar suas derrotas.";

    }



    return response;


}




async function saveAIMessage(conversationId, content){


    return await prisma.message.create({


        data:{


            content,

            role:"assistant",

            conversationId


        }


    });


}




module.exports={

    generateResponse,

    saveAIMessage

};