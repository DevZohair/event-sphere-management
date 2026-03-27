import Expo from "../models/Expo.js";

// Create new Expo
export const createExpo = async (req, res) => {
  try {
    const { title, date, location, description } = req.body;
    const theme = req.file ? `/uploads/${req.file.filename}` : "";
    const expo = await Expo.create({
      title,
      date,
      location,
      description,
      theme,
    });

    res.status(201).json({ message: "Expo created successfully", expo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all expos
export const getExpos = async (req, res) => {
  try {
    const expos = await Expo.find().sort({ date: 1 });
    res.status(200).json(expos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get single expo
export const getExpo = async (req, res) => {
  try {
    const expo = await Expo.findById(req.params.id);
    if (!expo) return res.status(404).json({ message: "Expo not found" });
    res.status(200).json(expo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update expo
export const updateExpo = async (req, res) => {
  try {
    const updateData = {
      title: req.body.title,
      date: req.body.date,
      location: req.body.location,
      description: req.body.description,
    };

    // if new image uploaded
    if (req.file) {
      updateData.theme = `/uploads/${req.file.filename}`;
    }

    const expo = await Expo.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!expo) return res.status(404).json({ message: "Expo not found" });

    res.status(200).json({ message: "Expo updated successfully", expo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete expo
export const deleteExpo = async (req, res) => {
  try {
    const expo = await Expo.findByIdAndDelete(req.params.id);
    if (!expo) return res.status(404).json({ message: "Expo not found" });
    res.status(200).json({ message: "Expo deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};