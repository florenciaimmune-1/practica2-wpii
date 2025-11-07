const Restaurante = require("../models/restaurante.models");

function validarBodyPlato(req, res, next) {
  const { nombre, precio, restauranteId } = req.body || {};
  if (!nombre || typeof nombre !== "string") {
    return res.status(400).json({ mensaje: "falta nombre" });
  }
  if (precio === undefined || typeof precio !== "number") {
    return res.status(400).json({ mensaje: "falta precio" });
  }
  if (!restauranteId) {
    return res.status(400).json({ mensaje: "falta Id" });
  }
  next();
}

async function verificarRestauranteExiste(req, res, next) {
  try {
    const restauranteId = req.body?.restauranteId || req.params?.restauranteId;
    const restaurante = await Restaurante.findById(restauranteId);
    if (!restaurante) {
      return res.status(404).json({ mensaje: "Error" });
    }
    req.restaurante = restaurante;
    next();
  } catch (e) {
    next(e);
  }
}

function leerPagina(req, res, next) {
  const raw = Number(req.query.page || 1);
  req.page = Number.isNaN(raw) || raw < 1 ? 1 : raw;
  next();
}

module.exports = { validarBodyPlato, verificarRestauranteExiste, leerPagina };
