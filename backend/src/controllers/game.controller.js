const gameService = require("../services/game.service");


async function createGame(req, res) {

    try {

        const game = await gameService.createGame(
            req.body.name
        );


        res.status(201).json({

            message: "Jogo criado com sucesso",

            game

        });


    } catch(error) {


        res.status(400).json({

            error: error.message

        });


    }

}



async function listGames(req, res) {

    try {


        const games = await gameService.listGames();


        res.json(games);


    } catch(error) {


        res.status(500).json({

            error:error.message

        });


    }

}



module.exports = {

    createGame,
    listGames

};