const { Router } = require("express");
const platoRoutes = require("./plato.routes");
const restauranteRoutes = require("./restaurante.routes");
const router = Router();

router.use("/plato", platoRoutes);
router.use("/restaurante", restauranteRoutes);

module.exports = router;

