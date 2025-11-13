import { Router } from "express";
import {
  getVehicles,
  getAvailableVehicles,
  createVehicle,
  replaceVehicle,
  updateVehicle,
  deleteVehicle
} from "../controllers/vehicle.controller";

const router = Router();

router.get("/vehicles", getVehicles);
router.get("/available-vehicles", getAvailableVehicles);
router.post("/vehicles", createVehicle);
router.put("/vehicles", replaceVehicle);
router.patch("/vehicles", updateVehicle);
router.delete("/vehicles", deleteVehicle);

export default router;
