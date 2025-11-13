import express from "express";
import cors from "cors";
import vehicleRoutes from "./routes/vehicle.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", vehicleRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
