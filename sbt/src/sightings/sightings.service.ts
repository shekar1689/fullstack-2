import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Sighting } from './schemas/sighting.schema';
import { CreateSightingDto } from './dto/create-sighting.dto';
import { UpdateSightingDto } from './dto/update-sighting.dto';

@Injectable()
export class SightingsService {
  constructor(
    @InjectModel(Sighting.name) private sightingModel: Model<Sighting>,
  ) {}

  create(createDto: CreateSightingDto) {
    return this.sightingModel.create(createDto);
  }

  findAll(filters: any = {}) {
    return this.sightingModel.find(filters).exec();
  }

  async findOne(id: string) {
    const sighting = await this.sightingModel.findById(id).exec();
    if (!sighting) throw new NotFoundException('Sighting not found');
    return sighting;
  }

  async update(id: string, updateDto: UpdateSightingDto) {
    const updated = await this.sightingModel
      .findByIdAndUpdate(id, updateDto, { new: true })
      .exec();
    if (!updated) throw new NotFoundException('Sighting not found');
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.sightingModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Sighting not found');
    return deleted;
  }

  getStatsBySpecies() {
    return this.sightingModel.aggregate([
      { $group: { _id: '$species', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
  }

  getStatsByLocation() {
    return this.sightingModel.aggregate([
      { $group: { _id: '$location', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
  }

  getTopSpecies() {
    return this.sightingModel.aggregate([
      { $group: { _id: '$species', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);
  }
}
