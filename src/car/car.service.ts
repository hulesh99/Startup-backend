import { Injectable, NotFoundException  } from '@nestjs/common';
import { CarDto } from './dto/car.dto.js';
import { CreateCarDto } from './dto/create-car.dto.js';
import { UpdateCarDto } from './dto/update-car.dto.js';

@Injectable()
export class CarService {
    private cars: CarDto[] = [];
    private idCounter = 1;

    findAll(): CarDto[] {
        return this.cars;
    }

    findById(id: number): CarDto {
        const car = this.cars.find((c) => c.id === id);
        if (!car) {
            throw new Error('Car not found');
        }
        return car;
    }

    addCar(createCarDto: CreateCarDto): CarDto {
        const newCar: CarDto = {
            id: this.idCounter++,
            rating: 0,
            ...createCarDto,
        };

        this.cars.push(newCar);
        return newCar;
    }

    updateCar(id: number, dto: UpdateCarDto): CarDto {
        const car = this.cars.find((c) => c.id === id);

        if (!car) {
            throw new NotFoundException('Car not found');
        }

        Object.assign(car, dto);
        return car;
    }

    deleteCar(id: number): { message: string } {
        const index = this.cars.findIndex((car) => car.id === id);

        if (index === -1) {
            throw new NotFoundException('Car not found');
        }

        this.cars.splice(index, 1);

        return { message: 'Car deleted successfully' };
    }
}
