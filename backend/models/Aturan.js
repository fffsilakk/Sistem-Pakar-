import mongoose from "mongoose";

const aturanSchema = new mongoose.Schema({
  kode: { type: String, required: true, unique: true },
  gejala: [{ type: String }], // Array kode gejala
  gangguan: { type: String, required: true }, // Kode gangguan
  solusi: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Aturan", aturanSchema);
