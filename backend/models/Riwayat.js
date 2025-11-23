import mongoose from "mongoose";

const riwayatSchema = new mongoose.Schema({
  user: { type: String },
  gejala: [{ type: String }],
  hasil: { type: String },
  solusi: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Riwayat", riwayatSchema);
