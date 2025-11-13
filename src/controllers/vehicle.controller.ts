import { Request, Response } from "express";
import { vehicles } from "../data/vehicles";
import { Vehicle } from "../models/vehicle.model";


export const getVehicles = (req: Request, res: Response) => {
  res.json(vehicles);
};


export const getAvailableVehicles = (req: Request, res: Response) => {
  const available = vehicles.filter(v => v.available === true);
  res.json(available);
};

export const createVehicle = (req: Request, res: Response) => {
  const { brand, model, year } = req.body;

  const newVehicle: Vehicle = {
    id: vehicles.length ? vehicles[vehicles.length - 1].id + 1 : 1,
    brand,
    model,
    year,
    available: true
  };

  vehicles.push(newVehicle);

  res.json({
    message: "Vehicle added successfully",
    vehicle: newVehicle
  });
};


export const replaceVehicle = (req: Request, res: Response) => {
  const { id, brand, model, year, available } = req.body;

  const index = vehicles.findIndex(v => v.id === id);

  const newVehicle: Vehicle = { id, brand, model, year, available };

  if (index !== -1) {
    vehicles[index] = newVehicle;
    res.json({ message: "Vehicle updated successfully" });
  } else {
    vehicles.push(newVehicle);
    res.json({ message: "Vehicle added successfully" });
  }
};


export const updateVehicle = (req: Request, res: Response) => {
  const { id, ...data } = req.body;

  const index = vehicles.findIndex(v => v.id === id);
  if (index === -1)
    return res.status(404).json({ message: "Vehicle not found" });

  vehicles[index] = {
    ...vehicles[index],
    ...data
  };

  res.json({
    message: "Vehicle partially updated",
    vehicle: vehicles[index]
  });
};


export const deleteVehicle = (req: Request, res: Response) => {
  const { id } = req.body;

  const index = vehicles.findIndex(v => v.id === id);
  if (index === -1)
    return res.status(404).json({ message: "Vehicle not found" });

  vehicles.splice(index, 1);

  res.json({
    message: "Vehicle deleted successfully"
  });
};
