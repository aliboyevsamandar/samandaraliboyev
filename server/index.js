require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./configs/db.config");

const authRoutes = require("./routes/auth.route");
const skillRoutes = require("./routes/skill.route");
const projectRoutes = require("./routes/project.route");
const contactRoutes = require("./routes/contact.route");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/contacts", contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
