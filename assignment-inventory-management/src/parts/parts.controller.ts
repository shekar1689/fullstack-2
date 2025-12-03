import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PartsService } from './parts.service';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
// import { Roles } from '../auth/decorators/roles.decorator'; // We'll create this decorator if needed

@ApiTags('parts')
@ApiBearerAuth()
@Controller('parts')
@UseGuards(JwtAuthGuard, RolesGuard) // Apply guards here for role-based access control
export class PartsController {
  constructor(private readonly partsService: PartsService) {}

  @Post()
  //   @Roles('admin') // Only admin can create parts
  async create(@Body() createPartDto: CreatePartDto) {
    return this.partsService.create(createPartDto);
  }

  @Get()
  async findAll(@Query() query: any) {
    return this.partsService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.partsService.findOne(id);
  }

  @Put(':id')
  //   @Roles('admin') // Only admin can update parts
  async update(@Param('id') id: string, @Body() updatePartDto: UpdatePartDto) {
    return this.partsService.update(id, updatePartDto);
  }

  @Delete(':id')
  //   @Roles('admin') // Only admin can delete parts
  async remove(@Param('id') id: string) {
    return this.partsService.remove(id);
  }
}
