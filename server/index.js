import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import ideaRoutes from "./routes/ideas.js";

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/startup-validator";
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log("MongoDB connection error:", err));

app.use("/ideas", ideaRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));