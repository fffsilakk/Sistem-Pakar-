import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Gangguan from "./models/Gangguan.js";
import Gejala from "./models/Gejala.js";
import Aturan from "./models/Aturan.js";

dotenv.config();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Gangguan.deleteMany({});
    await Gejala.deleteMany({});
    await Aturan.deleteMany({});

    console.log("🗑️  Data lama dihapus...");

    // Create users
    await User.create([
      { username: "admin", password: "admin123", role: "admin" },
      { username: "user", password: "user123", role: "user" },
    ]);
    console.log("👤 Users created");

    // Create gangguan
    await Gangguan.create([
      {
        kode: "G01",
        nama: "Network Cable Unplugged",
        deskripsi: "Kabel jaringan terlepas atau tidak terhubung",
      },
      {
        kode: "G02",
        nama: "IP Address Conflict",
        deskripsi: "Bentrokan alamat IP antar perangkat",
      },
      {
        kode: "G03",
        nama: "Destination Host Unreachable",
        deskripsi: "Host tujuan tidak dapat dijangkau",
      },
      {
        kode: "G04",
        nama: "Request Time Out",
        deskripsi: "Permintaan koneksi timeout",
      },
    ]);
    console.log("🔧 Gangguan created");

    // Create gejala
    await Gejala.create([
      { kode: "GJ01", deskripsi: 'Muncul pesan "Network Cable Unplugged"' },
      {
        kode: "GJ02",
        deskripsi: "Ikon jaringan menampilkan tanda silang merah",
      },
      { kode: "GJ03", deskripsi: "Lampu indikator NIC tidak menyala" },
      {
        kode: "GJ04",
        deskripsi: "Kabel jaringan terlihat tidak terpasang dengan baik",
      },
      {
        kode: "GJ05",
        deskripsi: 'Muncul pesan "Windows has detected an IP address conflict"',
      },
      { kode: "GJ06", deskripsi: "Koneksi internet terputus-putus" },
      { kode: "GJ07", deskripsi: "Tidak bisa mengakses jaringan lokal" },
      { kode: "GJ08", deskripsi: "IP address sama dengan komputer lain" },
      {
        kode: "GJ09",
        deskripsi: 'Ping ke gateway menunjukkan "Destination Host Unreachable"',
      },
      { kode: "GJ10", deskripsi: "Tidak bisa mengakses server lokal" },
      { kode: "GJ11", deskripsi: "Routing table bermasalah" },
      { kode: "GJ12", deskripsi: "Gateway tidak merespon" },
      { kode: "GJ13", deskripsi: "Konfigurasi IP tidak sesuai dengan subnet" },
      { kode: "GJ14", deskripsi: 'Ping menunjukkan "Request Timed Out"' },
      { kode: "GJ15", deskripsi: "Koneksi sangat lambat" },
      { kode: "GJ16", deskripsi: "Firewall memblokir koneksi" },
      { kode: "GJ17", deskripsi: "Kabel jaringan rusak atau longgar" },
      { kode: "GJ18", deskripsi: "Port switch bermasalah" },
    ]);
    console.log("📋 Gejala created");

    // Create aturan (Multiple + Single Gejala)
    await Aturan.create([
      // Aturan Multiple Gejala (3 gejala)
      {
        kode: "R01",
        gejala: ["GJ01", "GJ02", "GJ04"],
        gangguan: "G01",
        solusi:
          "Pastikan kabel jaringan terpasang dengan benar pada port NIC dan switch. Periksa apakah kabel crimping dengan baik.",
      },
      {
        kode: "R02",
        gejala: ["GJ01", "GJ03"],
        gangguan: "G01",
        solusi:
          "Periksa kondisi kabel jaringan, ganti jika rusak. Periksa port switch dan pastikan lampu indikator NIC menyala.",
      },
      {
        kode: "R03",
        gejala: ["GJ05", "GJ06", "GJ08"],
        gangguan: "G02",
        solusi:
          "Lakukan ipconfig /release lalu ipconfig /renew di Command Prompt. Atau ubah ke IP static yang berbeda.",
      },
      {
        kode: "R04",
        gejala: ["GJ05", "GJ07"],
        gangguan: "G02",
        solusi:
          "Ubah IP address menjadi IP static yang berbeda atau restart DHCP server. Pastikan tidak ada IP yang sama di jaringan.",
      },
      {
        kode: "R05",
        gejala: ["GJ09", "GJ12", "GJ13"],
        gangguan: "G03",
        solusi:
          "Periksa konfigurasi IP, pastikan sesuai dengan subnet jaringan. Periksa gateway dan pastikan gateway aktif dan dapat diping.",
      },
      {
        kode: "R06",
        gejala: ["GJ09", "GJ10", "GJ11"],
        gangguan: "G03",
        solusi:
          'Periksa routing table dengan perintah "route print". Konfigurasi ulang gateway atau hubungi administrator jaringan.',
      },
      {
        kode: "R07",
        gejala: ["GJ14", "GJ15", "GJ17"],
        gangguan: "G04",
        solusi:
          "Periksa kondisi kabel jaringan, pastikan tidak ada kerusakan, sambungan longgar, atau kabel tertekuk.",
      },
      {
        kode: "R08",
        gejala: ["GJ14", "GJ16"],
        gangguan: "G04",
        solusi:
          'Periksa konfigurasi firewall dengan perintah "netsh advfirewall show allprofiles". Nonaktifkan sementara atau izinkan koneksi jaringan lokal.',
      },
      {
        kode: "R09",
        gejala: ["GJ14", "GJ18"],
        gangguan: "G04",
        solusi:
          "Periksa kondisi port switch. Pindahkan kabel ke port lain atau hubungi teknisi untuk cek kondisi switch.",
      },

      // Aturan Single Gejala (untuk diagnosis cepat)
      {
        kode: "R10",
        gejala: ["GJ01"],
        gangguan: "G01",
        solusi:
          "Kemungkinan kabel jaringan terlepas atau tidak terpasang dengan baik. Cek koneksi kabel pada port NIC dan switch.",
      },
      {
        kode: "R11",
        gejala: ["GJ02"],
        gangguan: "G01",
        solusi:
          "Ikon tanda silang merah menandakan tidak ada koneksi fisik. Periksa kabel jaringan dan pastikan terpasang dengan benar.",
      },
      {
        kode: "R12",
        gejala: ["GJ03"],
        gangguan: "G01",
        solusi:
          "Lampu NIC tidak menyala menandakan tidak ada koneksi. Cek kabel jaringan, port NIC, atau port switch.",
      },
      {
        kode: "R13",
        gejala: ["GJ05"],
        gangguan: "G02",
        solusi:
          "Kemungkinan IP address conflict. Restart komputer atau lakukan ipconfig /release dan /renew.",
      },
      {
        kode: "R14",
        gejala: ["GJ06"],
        gangguan: "G02",
        solusi:
          "Koneksi terputus-putus bisa disebabkan IP conflict. Cek apakah ada komputer lain dengan IP yang sama.",
      },
      {
        kode: "R15",
        gejala: ["GJ09"],
        gangguan: "G03",
        solusi:
          "Kemungkinan masalah routing atau gateway tidak aktif. Cek konfigurasi IP dan pastikan gateway dapat diping.",
      },
      {
        kode: "R16",
        gejala: ["GJ14"],
        gangguan: "G04",
        solusi:
          "Kemungkinan timeout atau koneksi lambat. Cek kabel jaringan, port switch, atau firewall yang memblokir.",
      },
      {
        kode: "R17",
        gejala: ["GJ15"],
        gangguan: "G04",
        solusi:
          "Koneksi lambat bisa disebabkan kabel rusak, port switch bermasalah, atau bandwidth penuh.",
      },
    ]);
    console.log("📐 Aturan created");

    console.log("\n✅ Seed data berhasil!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🔐 LOGIN CREDENTIALS:");
    console.log("   Admin: username=admin, password=admin123");
    console.log("   User:  username=user, password=user123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📊 DATA SUMMARY:");
    console.log("   - 2 Users");
    console.log("   - 4 Gangguan");
    console.log("   - 18 Gejala");
    console.log("   - 17 Aturan (9 multiple + 8 single gejala)");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
