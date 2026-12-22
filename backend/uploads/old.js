// ================== IMPORTS ==================
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mongoose = require("mongoose");

const User = require("./user");
const validateUser = require("./ValidUser");

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ================== MULTER ==================
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// ================== ROUTES ==================

// Home & check
app.get("/", (req, res) => res.send("Home"));
app.get("/check", (req, res) => res.json({ status: "Server running" }));

// CREATE
app.post("/create", upload.single("image"), validateUser, async (req, res) =>
  res.json(await User.create({ ...req.body, image: req.file?.filename || null }))
);

// READ
app.get("/read", async (req, res) => res.json(await User.find()));

// UPDATE
app.put("/update/:id", upload.single("image"), validateUser, async (req, res) => {
  const update = { ...req.body };
  if (req.file) update.image = req.file.filename;
  res.json({ message: "User updated", data: await User.findByIdAndUpdate(req.params.id, update, { new: true }) });
});

// DELETE
app.delete("/delete/:id", async (req, res) => 
  res.json({ message: "Deleted", data: await User.findByIdAndDelete(req.params.id) })
);

// ================== SERVER ==================
app.listen(port, () => console.log("Server running on port", port));
