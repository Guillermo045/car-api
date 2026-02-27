import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';

@Injectable()
export class CarsService {
  private cars = [];
  private idCounter = 1;

  findAll() {
    return this.cars;
  }

  findOne(id: number) {
    const car = this.cars.find(c => c.id === id);
    if (!car) throw new NotFoundException(`Car with id ${id} not found`);
    return car;
  }

  create(createCarDto: CreateCarDto) {
    const car = { id: this.idCounter++, ...createCarDto };
    this.cars.push(car);
    return car;
  }

  update(id: number, updateCarDto: CreateCarDto) {
    const index = this.cars.findIndex(c => c.id === id);
    if (index === -1) throw new NotFoundException(`Car with id ${id} not found`);
    this.cars[index] = { ...this.cars[index], ...updateCarDto };
    return this.cars[index];
  }

  remove(id: number) {
    const index = this.cars.findIndex(c => c.id === id);
    if (index === -1) throw new NotFoundException(`Car with id ${id} not found`);
    return this.cars.splice(index, 1)[0];
  }
}