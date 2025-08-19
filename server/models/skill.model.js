const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String },
  image: { type: String },
});

module.exports = mongoose.model("Skill", skillSchema);
