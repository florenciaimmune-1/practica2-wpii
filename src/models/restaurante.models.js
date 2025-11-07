const { Schema, model } = require("mongoose");

const RestauranteSchema = new Schema(
  {nombre: { type: String, required: true, trim: true, unique: true }},
  {timestamps: true, versionKey: false }
);

module.exports = model("restaurante", RestauranteSchema);
