import mongoose from "mongoose";

const expoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    theme: {
      type: String,
      required: false,
    },
  },
  { timestamps: true }
);

const Expo = mongoose.model("Expo", expoSchema);

export default Expo;