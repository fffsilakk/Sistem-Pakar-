import mongoose from "mongoose";

const gangguanSchema = new mongoose.Schema({
  kode: { type: String, required: true, unique: true },
  nama: { type: String, required: true },
  deskripsi: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Gangguan", gangguanSchema);
