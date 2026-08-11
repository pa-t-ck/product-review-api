const express = require("express");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

// User routes
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Product Review API is running"
  });
});

module.exports = app;