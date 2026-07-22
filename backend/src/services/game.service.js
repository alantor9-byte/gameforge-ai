const prisma = require("../prisma/client");


async function createGame(name){

    const existingGame = await prisma.game.findUnique({

        where:{
            name
        }

    });


    if(existingGame){

        throw new Error("Jogo já cadastrado");

    }


    const game = await prisma.game.create({

        data:{
            name
        }

    });


    return game;

}



async function listGames(){

    return await prisma.game.findMany({

        orderBy:{
            name:"asc"
        }

    });

}



module.exports = {

    createGame,
    listGames

};