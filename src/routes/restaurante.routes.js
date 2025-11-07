const { Router } = require("express");
const { crearRestaurante, listarRestaurantes } = require("../controllers/restaurantes.controllers");
const router = Router();

router.post("/agregar", crearRestaurante);
router.get("/", listarRestaurantes);

module.exports = router;
