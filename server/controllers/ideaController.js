import Idea from "../models/idea.js";
import axios from "axios";

export const createIdea = async (req, res) => {
  try {
    const { title, description } = req.body;

    const aiUrl = process.env.AI_SERVICE_URL || "http://localhost:8000";
    const aiRes = await axios.post(`${aiUrl}/analyze`, {
      title,
      description
    });

    const idea = await Idea.create({
      title,
      description,
      report: aiRes.data
    });

    res.json(idea);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getIdeas = async (req, res) => {
  const ideas = await Idea.find().sort({ createdAt: -1 });
  res.json(ideas);
};

export const getIdeaById = async (req, res) => {
  const idea = await Idea.findById(req.params.id);
  res.json(idea);
};

export const deleteIdea = async (req, res) => {
  await Idea.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};