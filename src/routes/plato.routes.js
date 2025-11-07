const { Router } = require("express");
const { crearPlato, platosPorRestaurante } = require("../controllers/platos.controllers");
const { validarBodyPlato, verificarRestauranteExiste, leerPagina } = require("../middleware/validaciones");
const router = Router();

router.post(
  "/agregar",
  validarBodyPlato,
  verificarRestauranteExiste,
  crearPlato
);

router.get(
  "/por-restaurante/:restauranteId",
  leerPagina,
  verificarRestauranteExiste,
  platosPorRestaurante
);

module.exports = router;
