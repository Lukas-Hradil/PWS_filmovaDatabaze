const mongoose = require("mongoose");

const filmSchema = new mongoose.Schema({
  nazev: { type: String, required: true },
  reziser: { type: String, required: true },
  zanr: { type: String, required: true },
  rok: { type: Number },
  popis: { type: String },
  image: {
    type: String,
    default: ""
  }
}, { timestamps: true });

module.exports = mongoose.model("Film", filmSchema);