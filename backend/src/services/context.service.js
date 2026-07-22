const prisma = require("../prisma/client");


async function getUserContext(userId){


    const user = await prisma.user.findUnique({

        where:{
            id:userId
        },

        include:{


            profiles:{

                include:{

                    game:true

                }

            },


            conversations:{

                include:{

                    messages:true

                },


                orderBy:{

                    createdAt:"desc"

                },


                take:5

            }


        }


    });



    if(!user){

        throw new Error(
            "Usuário não encontrado"
        );

    }



    return user;


}



module.exports={

    getUserContext

};