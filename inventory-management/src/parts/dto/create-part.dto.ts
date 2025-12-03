import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';

export class CreatePartDto {
  @ApiProperty({ example: '1967 Mustang Carburetor' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Mustang' })
  @IsNotEmpty()
  model: string;

  @ApiProperty({ example: 250.5 })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(0)
  quantity: number;

  @ApiProperty({ example: 'engine' })
  @IsOptional()
  category?: string;

  @ApiProperty({ example: 'High-performance carburetor for Mustang models.' })
  @IsOptional()
  description?: string;
}
