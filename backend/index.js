import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import manageRouter from "./Routes/manage.route.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/", manageRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

