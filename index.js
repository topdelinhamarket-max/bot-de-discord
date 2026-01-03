import express from "express";
import dotenv from "dotenv";
import vmRoutes from "./routes/vm.routes.js";
import "./services/nebula.service.js";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("GM Cloud está online 🚀");
});

app.use("/vms", vmRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`☁️ GM Cloud rodando na porta ${PORT}`);
});
