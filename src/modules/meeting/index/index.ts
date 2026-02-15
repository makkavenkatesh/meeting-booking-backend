import { sequelize } from "../../config/db";
import { User } from "../module/user.model";
import { Meeting } from "../module/meeting.model";

export const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true }); // create or update tables
    console.log("✅ All models synchronized successfully.");
  } catch (error) {
    console.error("❌ Error syncing database:", error);
  }
};
