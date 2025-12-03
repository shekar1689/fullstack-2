import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { Part, PartDocument } from './schemas/part.schema';

@Injectable()
export class PartsService {
  constructor(@InjectModel(Part.name) private partModel: Model<PartDocument>) {}

  async create(createPartDto: CreatePartDto): Promise<Part> {
    const createdPart = new this.partModel(createPartDto);
    return createdPart.save();
  }

  async findAll(query?: any): Promise<Part[]> {
    // Implement filters if provided in query
    return this.partModel.find(query).exec();
  }

  async findOne(id: string): Promise<Part> {
    const part = await this.partModel.findById(id).exec();
    if (!part) {
      throw new NotFoundException(`Part with id ${id} not found`);
    }
    return part;
  }

  async update(id: string, updatePartDto: UpdatePartDto): Promise<Part> {
    const updatedPart = await this.partModel
      .findByIdAndUpdate(id, updatePartDto, {
        new: true,
      })
      .exec();
    if (!updatedPart) {
      throw new NotFoundException(`Part with id ${id} not found`);
    }
    return updatedPart;
  }

  async remove(id: string): Promise<Part> {
    const deletedPart = await this.partModel.findByIdAndDelete(id).exec();
    if (!deletedPart) {
      throw new NotFoundException(`Part with id ${id} not found`);
    }
    return deletedPart;
  }
}
