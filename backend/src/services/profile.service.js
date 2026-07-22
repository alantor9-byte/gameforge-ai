const prisma = require("../prisma/client");


async function createProfile(userId, data) {


    const profile = await prisma.gameProfile.create({

        data: {

            nickname: data.nickname,

            rank: data.rank,

            server: data.server,

            level: data.level,

            mainCharacter: data.mainCharacter,

            userId: userId,

            gameId: data.gameId

        }

    });


    return profile;

}



async function getProfiles(userId) {


    return await prisma.gameProfile.findMany({

        where: {

            userId

        },

        include: {

            game: true

        }

    });


}



module.exports = {

    createProfile,

    getProfiles

};