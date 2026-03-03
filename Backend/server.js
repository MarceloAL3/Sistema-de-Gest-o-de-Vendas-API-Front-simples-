const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Banco conectado"));

app.use("/auth", require("./routes/auth"));

app.listen(3001, () => console.log("Servidor rodando"));