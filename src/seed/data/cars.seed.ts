import { Car } from "src/cars/entities/car.entity";
import { v7 as uuid } from "uuid"


export const CARS_SEED: Car[] = [
  {
    id: uuid(),
    brand: "Toyota",
    model: "4runner"
  },
  {
    id: uuid(),
    brand: "Honda",
    model: "Civic"
  },
  {
    id: uuid(),
    brand: "Pontiac",
    model: "Sunfire"
  },
  {
    id: uuid(),
    brand: "Chevrolet",
    model: "Aveo"
  }
]