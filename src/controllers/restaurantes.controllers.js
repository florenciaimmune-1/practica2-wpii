const Restaurante = require("../models/restaurante.models");

async function crearRestaurante(req, res, next) {
  try {
    const { nombre } = req.body;
    if (!nombre) return res.status(400).json({ mensaje: "nombre requerido" });
    const existe = await Restaurante.findOne({ nombre });
    if (existe) return res.status(409).json({ mensaje: "Restaurante duplicado" });
    const doc = await Restaurante.create({ nombre });
    res.status(201).json(doc);
  } catch (e) { next(e); }
}

async function listarRestaurantes(req, res, next) {
  try {
    const data = await Restaurante.find().sort({ nombre: 1 });
    res.json(data);
  } catch (e) { next(e); }
}

module.exports = { crearRestaurante, listarRestaurantes };
