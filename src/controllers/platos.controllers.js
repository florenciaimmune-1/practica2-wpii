const Plato = require("../models/plato.models");

async function crearPlato(req, res, next) {
  try {
    const { nombre, precio } = req.body;
    const restaurante = req.restaurante;
    const nuevo = await Plato.create({
      nombre,
      precio,
      restaurante: restaurante._id
    });
    res.status(201).json(nuevo);
  } catch (e) { next(e); }
}

async function platosPorRestaurante(req, res, next) {
  try {
    const restaurante = req.restaurante;
    const page = req.page;
    const porPagina = 3;

    const [total, data] = await Promise.all([
      Plato.countDocuments({ restaurante: restaurante._id }),
      Plato.find({ restaurante: restaurante._id })
        .populate("restaurante", "nombre")
        .limit(porPagina)
        .skip((page - 1) * porPagina)
        .sort({ _id: 1 })
    ]);
    const totalPages = Math.max(1, Math.ceil(total / porPagina));
    const dataFormateada = data.map((p) => ({
      name: p.nombre,
      price: p.precio,
      restaurant: {
        _id: p.restaurante?._id,
        name: p.restaurante?.nombre
      }
    }));
    res.json({
      info: { page, total, totalPages },
      data: dataFormateada
    });
  } catch (e) { next(e); }
}

module.exports = { crearPlato, platosPorRestaurante };
