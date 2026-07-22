const prisma = require("../prisma/client");

async function connectDatabase() {
  try {
    await prisma.$connect();

    console.log("✅ Banco PostgreSQL conectado via Prisma");

  } catch (error) {

    console.error(
      "❌ Falha ao conectar no PostgreSQL:",
      error
    );

    process.exit(1);
  }
}

module.exports = connectDatabase;