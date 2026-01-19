export class CarDto {
    id: number;
    name: string;
    description: string;
    brand: string;
    type: string;
    price_per_km: number;
    transmission: string;
    fuelType: string;
    seats: number;
    imageUrl: string;
    available: boolean;
    location: string;
    features: string[];
    rating: number;
}
