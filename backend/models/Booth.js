import mongoose from "mongoose";

const boothSchema = new mongoose.Schema({
  expo: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true }, // Which expo this booth belongs to
  boothNumber: { type: String, required: true }, // Unique booth identifier, e.g., "A1", "B2"
  exhibitor: { type: String, default: "" }, // Optional exhibitor assigned to this booth
  status: { type: String, enum: ["available", "reserved"], default: "available" }, // Track if booth is assigned
}, { timestamps: true });

export default mongoose.model("Booth", boothSchema);