import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { SightingsService } from './sightings.service';
import { CreateSightingDto } from './dto/create-sighting.dto';
import { UpdateSightingDto } from './dto/update-sighting.dto';

@Controller('sightings')
export class SightingsController {
  constructor(private readonly sightingsService: SightingsService) {}

  @Post()
  create(@Body() dto: CreateSightingDto) {
    return this.sightingsService.create(dto);
  }

  @Get()
  findAll(@Query() query: any) {
    return this.sightingsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sightingsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSightingDto) {
    return this.sightingsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sightingsService.remove(id);
  }

  @Get('stats/species')
  statsBySpecies() {
    return this.sightingsService.getStatsBySpecies();
  }

  @Get('stats/location')
  statsByLocation() {
    return this.sightingsService.getStatsByLocation();
  }

  @Get('stats/top')
  topSpecies() {
    return this.sightingsService.getTopSpecies();
  }
}
