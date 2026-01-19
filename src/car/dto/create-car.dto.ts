import {
    IsString,
    IsNumber,
    IsBoolean,
    IsArray,
    IsOptional,
} from 'class-validator';

export class CreateCarDto {
    @IsString()
    name: string;

    @IsString()
    description: string;

    @IsString()
    brand: string;

    @IsString()
    type: string;

    @IsNumber()
    price_per_km: number;

    @IsString()
    transmission: string;

    @IsString()
    fuelType: string;

    @IsNumber()
    seats: number;

    @IsString()
    imageUrl: string;

    @IsBoolean()
    available: boolean;

    @IsString()
    location: string;

    @IsArray()
    features: string[];

    @IsNumber()
    @IsOptional()
    rating?: number;
}
