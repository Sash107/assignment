import mongoose from "mongoose";

const ideaSchema = new mongoose.Schema({
  title: String,
  description: String,
  report: Object
}, { timestamps: true });

export default mongoose.model("Idea", ideaSchema);