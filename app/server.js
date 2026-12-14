
const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const upload = multer({
  dest: "/tmp/uploads/",
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Please upload an image file."));
    }
  }
});

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Cats vs Dogs Classifier</title>
      <style>
        body {
          font-family: Arial;
          background: #f1edff;
          text-align: center;
          padding: 50px;
        }
        .container {
          background: white;
          padding: 35px;
          border-radius: 15px;
          max-width: 500px;
          margin: auto;
          box-shadow: 0 4px 15px #ccc;
        }
        button {
          background: #7952b3;
          color: white;
          padding: 12px 25px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🐱 Cats vs Dogs Classifier - Version 2 🐶</h1>
        <p>Upload an image to try our classification demo.</p>
        <form action="/predict" method="POST" enctype="multipart/form-data">
          <input type="file" name="image" accept="image/*" required>
          <br><br>
          <button type="submit">Classify Image</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

app.post("/predict", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).send("Please upload an image.");
  }

  const prediction = Math.random() > 0.5 ? "Cat 🐱" : "Dog 🐶";

  res.send(`
    <h1>Classification Result</h1>
    <h2>${prediction}</h2>
    <p>Prediction only. </p>
    <a href="/">Try another image</a>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).send("Application is healthy!");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Cats vs Dogs running on port ${PORT}`);
});
