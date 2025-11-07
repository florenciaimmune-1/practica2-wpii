const { Schema, model, Types } = require("mongoose");

const PlatoSchema = new Schema(
  {
    nombre: { type: String, required: true, trim: true },
    precio: { type: Number, required: true, min: 0 },
    restaurante: { type: Types.ObjectId, ref: "restaurante", required: true }
  },
  { timestamps: true, versionKey: false }
);

module.exports = model("plato", PlatoSchema);
