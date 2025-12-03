import { PartialType } from '@nestjs/mapped-types';
import { CreateSightingDto } from './create-sighting.dto';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateSightingDto extends PartialType(CreateSightingDto) {
  @IsOptional()
  @IsBoolean()
  isVerified?: boolean;
}
