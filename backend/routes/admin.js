import express from "express";
import Gangguan from "../models/Gangguan.js";
import Gejala from "../models/Gejala.js";
import Aturan from "../models/Aturan.js";

const router = express.Router();

// CRUD Gangguan
router.get("/gangguan", async (req, res) => {
  try {
    const gangguan = await Gangguan.find();
    res.json(gangguan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/gangguan", async (req, res) => {
  try {
    const gangguan = new Gangguan(req.body);
    await gangguan.save();
    res.status(201).json(gangguan);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/gangguan/:id", async (req, res) => {
  try {
    const gangguan = await Gangguan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(gangguan);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/gangguan/:id", async (req, res) => {
  try {
    await Gangguan.findByIdAndDelete(req.params.id);
    res.json({ message: "Gangguan deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CRUD Gejala
router.get("/gejala", async (req, res) => {
  try {
    const gejala = await Gejala.find();
    res.json(gejala);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/gejala", async (req, res) => {
  try {
    const gejala = new Gejala(req.body);
    await gejala.save();
    res.status(201).json(gejala);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/gejala/:id", async (req, res) => {
  try {
    const gejala = await Gejala.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(gejala);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/gejala/:id", async (req, res) => {
  try {
    await Gejala.findByIdAndDelete(req.params.id);
    res.json({ message: "Gejala deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// CRUD Aturan
router.get("/aturan", async (req, res) => {
  try {
    const aturan = await Aturan.find();
    res.json(aturan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/aturan", async (req, res) => {
  try {
    const aturan = new Aturan(req.body);
    await aturan.save();
    res.status(201).json(aturan);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/aturan/:id", async (req, res) => {
  try {
    const aturan = await Aturan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(aturan);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete("/aturan/:id", async (req, res) => {
  try {
    await Aturan.findByIdAndDelete(req.params.id);
    res.json({ message: "Aturan deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
