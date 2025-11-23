import express from "express";
import Aturan from "../models/Aturan.js";
import Gangguan from "../models/Gangguan.js";
import Gejala from "../models/Gejala.js";
import Riwayat from "../models/Riwayat.js";

const router = express.Router();

// Get all gejala
router.get("/gejala", async (req, res) => {
  try {
    const gejala = await Gejala.find();
    res.json(gejala);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Forward Chaining Diagnosis dengan Partial Matching
router.post("/diagnose", async (req, res) => {
  try {
    const { gejalaSelected, username } = req.body;

    // Get all rules
    const aturan = await Aturan.find();

    // Forward Chaining Algorithm dengan Partial Matching
    let hasilDiagnosis = null;
    let solusi = "";
    let matchedRule = null;
    let maxMatch = 0;
    let isExactMatch = false;

    // Cari aturan dengan matching terbanyak
    for (const rule of aturan) {
      // Hitung berapa gejala yang cocok
      const matchCount = rule.gejala.filter((g) =>
        gejalaSelected.includes(g)
      ).length;

      // Cek apakah exact match (semua gejala di rule cocok dengan yang dipilih)
      const exactMatch =
        rule.gejala.every((g) => gejalaSelected.includes(g)) &&
        rule.gejala.length === gejalaSelected.length;

      // Prioritas: exact match > partial match dengan count terbanyak
      if (exactMatch) {
        matchedRule = rule;
        maxMatch = matchCount;
        isExactMatch = true;
        break;
      }

      // Jika ada gejala yang cocok dan lebih banyak dari sebelumnya
      if (matchCount > 0 && matchCount > maxMatch) {
        maxMatch = matchCount;
        matchedRule = rule;
        isExactMatch = false;
      }
    }

    if (matchedRule) {
      const gangguan = await Gangguan.findOne({ kode: matchedRule.gangguan });
      hasilDiagnosis = gangguan.nama;
      solusi = matchedRule.solusi;

      // Tambahkan info confidence jika partial match
      if (!isExactMatch && maxMatch < matchedRule.gejala.length) {
        const confidence = (
          (maxMatch / matchedRule.gejala.length) *
          100
        ).toFixed(1);
        solusi = `⚠️ Tingkat Keyakinan: ${confidence}% (${maxMatch}/${matchedRule.gejala.length} gejala cocok)\n\n${solusi}\n\n💡 Tip: Pilih lebih banyak gejala untuk diagnosis yang lebih akurat.`;
      } else if (isExactMatch) {
        solusi = `✅ Diagnosis Akurat (Semua gejala cocok)\n\n${solusi}`;
      }
    } else {
      hasilDiagnosis = "Gangguan tidak teridentifikasi";
      solusi =
        "Silakan hubungi teknisi untuk diagnosis lebih lanjut atau pilih lebih banyak gejala yang sesuai dengan kondisi jaringan Anda.";
    }

    // Save to riwayat
    const riwayat = new Riwayat({
      user: username || "Anonymous",
      gejala: gejalaSelected,
      hasil: hasilDiagnosis,
      solusi,
    });
    await riwayat.save();

    res.json({
      gangguan: hasilDiagnosis,
      solusi,
      confidence: isExactMatch
        ? 100
        : ((maxMatch / (matchedRule?.gejala.length || 1)) * 100).toFixed(1),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get riwayat
router.get("/riwayat", async (req, res) => {
  try {
    const riwayat = await Riwayat.find().sort({ createdAt: -1 }).limit(50);
    res.json(riwayat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
