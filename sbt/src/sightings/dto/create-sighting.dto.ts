import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Length,
  MaxLength,
} from 'class-validator';

export class CreateSightingDto {
  @IsNotEmpty()
  @IsString()
  @Length(2)
  species: string;

  @IsNotEmpty()
  @IsString()
  location: string;

  @IsOptional()
  @IsUrl()
  imageUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  reporterNotes?: string;
}
