// ================== IMPORTS ==================
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mongoose = require("mongoose")

const User = require("./user");
const validateUser = require("./ValidUser");

const app = express();
const port = 4000;

// ================== MIDDLEWARE ==================
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ================== DB CONNECT ==================
mongoose
  .connect("mongodb://127.0.0.1:27017/crud")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ================== MULTER ==================


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads")
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname)
  }
})
const upload = multer({ storage })

// ================== ROUTES ==================
app.get("/", (req_, res) => res.send("Home"));
app.get("/check", (_req, res) => res.json({ status: "Server running" }));

// CREATE

app.post("/create", upload.array("image", 5), async (req, res) => {

  let createData = await User.create({
    ...req.body,
    ...(req.files && { image: req.files.map(f => f.filename) })
  });

  res.json({
    message: "User Added Successfully",
    createData
  });
});

// READ
app.get("/read", async (_req, res) => res.json(await User.find()));


app.put("/update/:id", upload.array("image", 5), async (req, res) => {

  let updateData = {
    ...req.body,
    ...(req.files && { image: req.files.map(f => f.filename) })
  };

  const d = await User.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  res.json({ message: "Updated Successfully", d });
});

  


// DELETE
app.delete("/delete/:id", async (req, res) =>
  res.json(await User.findByIdAndDelete(req.params.id))
);

// ================== SERVER ==================
app.listen(port, () => console.log("Server running on", port));
