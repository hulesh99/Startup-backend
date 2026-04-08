import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Patch,
    Delete,
    ParseIntPipe, UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CarService } from './car.service.js';
import { CreateCarDto } from './dto/create-car.dto.js';
import { UpdateCarDto } from './dto/update-car.dto.js';


@UseGuards(JwtAuthGuard) // 🔒 PROTECT ALL ROUTES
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