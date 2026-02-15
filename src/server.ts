import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import userRoutes from "./modules/meeting/routes/user.routes";

dotenv.config();

const app = express();
app.use(express.json());

connectDB(); // connect to DB

app.use("/users", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
