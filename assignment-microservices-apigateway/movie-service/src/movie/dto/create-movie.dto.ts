import {
  IsArray,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateShowdetailsDto } from './create-showdetails.dto';

export class CreateMovieDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsNumber()
  duration: number;

  @IsArray()
  @IsString({ each: true })
  genre: string[];

  @IsString()
  language: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateShowdetailsDto)
  showdetails?: CreateShowdetailsDto[];
}
