import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import userRoute from "./routes/route.js";
const app = express();

dotenv.config({
  path: "./.env",
});
const port = process.env.PORT;

app.use(express.json());
app.use("/api/v1",userRoute)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

connectDB();
