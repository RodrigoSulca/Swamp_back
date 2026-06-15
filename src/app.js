import express from "express";
import cors from "cors";

import frogRoutes from "./routes/frogRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/frogs", frogRoutes);

export default app;