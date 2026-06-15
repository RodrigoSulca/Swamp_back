import "dotenv/config";

import app from "./app.js";
import sequelize from "./config/database.js";

import "./models/Frog.js";

const PORT = process.env.PORT || 3000;

try {
  await sequelize.authenticate();
  console.log("Base de datos conectada");

  await sequelize.sync();

  app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
  });

} catch (error) {
  console.error(error);
}