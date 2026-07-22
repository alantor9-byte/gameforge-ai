const profileService = require("../services/profile.service");


async function createProfile(req, res) {

    try {

        const profile = await profileService.createProfile(

            req.user.id,

            req.body

        );


        res.status(201).json({

            message: "Perfil gamer criado com sucesso",

            profile

        });


    } catch(error) {


        res.status(400).json({

            error: error.message

        });


    }

}



async function getProfiles(req, res) {

    try {


        const profiles = await profileService.getProfiles(

            req.user.id

        );


        res.json(profiles);



    } catch(error) {


        res.status(500).json({

            error:error.message

        });


    }

}



module.exports = {

    createProfile,

    getProfiles

};