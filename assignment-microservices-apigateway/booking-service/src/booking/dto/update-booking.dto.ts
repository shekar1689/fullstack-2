import { PartialType } from '@nestjs/mapped-types';
import { CreateBookingDto } from './create-booking.dto';
import { IsArray, IsOptional, IsNotEmpty } from 'class-validator';

export class UpdateBookingDto extends PartialType(CreateBookingDto) {
  @IsArray()
  @IsOptional()
  @IsNotEmpty({ each: true })
  seats?: string[];
}
