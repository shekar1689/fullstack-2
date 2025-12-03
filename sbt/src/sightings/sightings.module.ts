import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SightingsController } from './sightings.controller';
import { SightingsService } from './sightings.service';
import { Sighting, SightingSchema } from './schemas/sighting.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Sighting.name, schema: SightingSchema },
    ]),
  ],
  controllers: [SightingsController],
  providers: [SightingsService],
})
export class SightingsModule {}
