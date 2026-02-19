import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarDto, UpdateCarDto } from './dto';
import { v7 as uuid } from "uuid"
import { Car } from './entities/car.entity';


@Injectable()
export class CarsService {
  private cars: Car[] = [
    // {
    //   id: uuid(),
    //   brand: "Toyota",
    //   model: "Corolla"
    // },
  ]

  findAll() {
    return this.cars;
  }

  findOne(id: string) {
    const car = this.cars.find(item => item.id === id)

    if (!car)
      throw new NotFoundException(`There is no car with this ${id}`)

    return car;
  }

  create(createCarDto: CreateCarDto) {
    const car: Car = {
      id: uuid(),
      ...createCarDto
    }
    this.cars.push(car);
    return car;
  }

  update(id: string, updateCarDto: UpdateCarDto) {
    let carDB = this.findOne(id);

    this.cars = this.cars.map(car => {

      if (car.id === id) {
        carDB = {
          ...carDB,
          ...updateCarDto,
          id: uuid()
        }
        return carDB;
      }
      return car;
    })
    return carDB;
  }

  delete(id: string) {
    const car = this.findOne(id);
    this.cars = this.cars.filter(car => car.id !== id)
    return car;
  }

  fillCarsWithSeedData(cars: Car[]) {
    this.cars = cars;
  }
}
