import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Patch,
    Delete,
    ParseIntPipe,
} from '@nestjs/common';
import { CarService } from './car.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Controller('car')
export class CarController {
    constructor(private readonly carService: CarService) {}

    @Get()
    findAll() {
        return this.carService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.carService.findById(id);
    }

    // ✅ ADD CAR
    @Post()
    addCar(@Body() createCarDto: CreateCarDto) {
        return this.carService.addCar(createCarDto);
    }

    // ✅ UPDATE CAR
    @Patch(':id')
    updateCar(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateCarDto,
    ) {
        return this.carService.updateCar(id, dto);
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number) {
        return this.carService.deleteCar(id);
    }
}
