const mongoose = require("mongoose");

module.exports = async function conectarBD() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado");
  } catch (e) {
    console.error("Error conectando a Mongo:", e.message);
    process.exit(1);
  }
};
