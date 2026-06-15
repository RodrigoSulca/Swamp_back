import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Frog = sequelize.define("Frog", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING(50),
    allowNull: false
  },

  imageUrl: {
    type: DataTypes.TEXT,
    allowNull: true
  },

}, {
    timestamps: false
});

export default Frog;