const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const prisma = require("../prisma/client");


async function register(data) {

    const existingUser = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    });


    if (existingUser) {
        throw new Error("Usuário já cadastrado");
    }


    const passwordHash = await bcrypt.hash(
        data.password,
        10
    );


    const user = await prisma.user.create({

        data: {
            name: data.name,
            email: data.email,
            password: passwordHash
        }

    });


    return user;

}



async function login(email, password) {


    const user = await prisma.user.findUnique({

        where: {
            email
        }

    });


    if (!user) {
        throw new Error("Usuário não encontrado");
    }


    const validPassword = await bcrypt.compare(
        password,
        user.password
    );


    if (!validPassword) {
        throw new Error("Senha inválida");
    }


    const token = jwt.sign(

        {
            id: user.id,
            email: user.email
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "7d"
        }

    );


    return {

        token,

        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }

    };

}



module.exports = {

    register,
    login

};