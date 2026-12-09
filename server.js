const express = require("express");
const db = require("./config/database");
require("dotenv").config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Hotel Management API Berhasil Berjalan",
  });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await db.authenticate();

    console.log("Database berhasil terhubung!");

    app.listen(PORT, () => {
      console.log(`Server berjalan pada port ${PORT}`);
    });
  } catch (error) {
    console.error("Koneksi database gagal:", error.message);
  }
};

startServer();
