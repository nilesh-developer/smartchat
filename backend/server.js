require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const documentRoutes = require("./routes/documentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
// app.use("/uploads", express.static("uploads"));
const path = require("path");

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

const chatRoutes =
  require("./routes/chatRoutes");

app.use(
  "/api/chats",
  chatRoutes
);

const dashboardRoutes =
  require(
    "./routes/dashboardRoutes"
  );

app.use(
  "/api/dashboard",
  dashboardRoutes
);

const userRoutes =
  require(
    "./routes/userRoutes"
  );

app.use(
  "/api/users",
  userRoutes
);

const settingsRoutes =
  require(
    "./routes/settingsRoutes"
  );

app.use(
  "/api/settings",
  settingsRoutes
);

// Health Check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AI Knowledge Base API Running",
  });
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log(
        `🚀 Server running on port ${
          process.env.PORT || 5000
        }`
      );
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:");
    console.error(error);
  });