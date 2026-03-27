import Booth from "../models/Booth.js";

// Get all booths
export const getBooths = async (req, res) => {
  try {
    const booths = await Booth.find().populate("expo", "title"); // populate expo title
    res.json(booths);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch booths" });
  }
};

// Create a new booth
export const createBooth = async (req, res) => {
  const { expo, boothNumber } = req.body;

  if (!expo || !boothNumber) {
    return res.status(400).json({ message: "Expo and booth number are required" });
  }

  try {
    const newBooth = await Booth.create({ expo, boothNumber });
    res.status(201).json(newBooth);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create booth" });
  }
};

// Update a booth
export const updateBooth = async (req, res) => {
  const { id } = req.params;

  try {
    const updatedBooth = await Booth.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedBooth) return res.status(404).json({ message: "Booth not found" });
    res.json(updatedBooth);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update booth" });
  }
};

// Delete a booth
export const deleteBooth = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await Booth.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Booth not found" });
    res.json({ message: "Booth deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete booth" });
  }
};