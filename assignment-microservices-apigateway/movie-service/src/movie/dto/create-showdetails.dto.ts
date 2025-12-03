import { IsDate, IsNumber, IsString } from 'class-validator';

export class CreateShowdetailsDto {
  @IsString()
  cinemaLocation: string;

  @IsDate()
  startTime: Date;

  @IsNumber()
  availableSeats: number;
}
