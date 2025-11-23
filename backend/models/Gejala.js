import mongoose from "mongoose";

const gejalaSchema = new mongoose.Schema({
  kode: { type: String, required: true, unique: true },
  deskripsi: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Gejala", gejalaSchema);
