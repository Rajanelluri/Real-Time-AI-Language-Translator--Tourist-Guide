const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/audio" });

app.post("/upload", upload.single("audio"), (req, res) => {
  console.log("Audio received:", req.file.filename);
  res.json({ message: "Audio uploaded successfully" });
});

app.listen(3000, () => {
  console.log("Node server running on port 3000");
});
