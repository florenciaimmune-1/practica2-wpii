const express = require("express");
const cors = require("cors");
require("dotenv").config();

const conectarBD = require("./src/config/conex");
const apiRoutes = require("./src/routes/api.routes");

const app = express();
app.use(cors());
app.use(express.json());

conectarBD();

app.use("/api", apiRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ mensaje: err.message || "Error" });
});

// app.get("/", (req, res) => {
//  res.json({
//    ok: true,
//    api: "restaurante-api",
//    base: "/api"
//  });
//});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
